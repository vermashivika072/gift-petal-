'use client'

import { useEffect, useRef, useState } from 'react'
import { authFetch, logout } from '@/lib/auth'

interface Product {
  id: string
  name: string
  price: number | string
  category?: string
  occasion?: string
  care?: string
  desc?: string
  description?: string
  imgSrc?: string
  image?: string
}

interface ProductForm {
  name: string
  price: string
  category: string
  occasion: string
  care: string
  desc: string
  imageUrl: string
}

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'
const DEFAULT_IMAGE = '/images/gifting-bg.png'
const MAX_IMAGE_DIMENSION = 900
const MAX_FIRESTORE_IMAGE_LENGTH = 850000

const emptyForm: ProductForm = {
  name: '',
  price: '',
  category: '',
  occasion: '',
  care: '',
  desc: '',
  imageUrl: '',
}

const categoryLabels: Record<string, string> = {
  flowers: 'Flowers',
  hampers: 'Gift Hampers',
  chocolates: 'Chocolates',
  candles: 'Candles',
  soft_toys: 'Soft Toys',
  personalized: 'Personalized',
  trophies: 'Trophies',
  other: 'Other',
}

function getCategorySlug(category = '') {
  return category.toLowerCase().trim().replace(/\s+/g, '_').replace(/-/g, '_')
}

function getCategoryLabel(category = '') {
  const slug = getCategorySlug(category)
  return categoryLabels[slug] || category || 'Other'
}

function getProductImage(product: Product) {
  return product.image || product.imgSrc || DEFAULT_IMAGE
}

function resizeImage(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()

    reader.onerror = () => reject(new Error('Could not read image file.'))
    reader.onload = () => {
      const image = new window.Image()

      image.onerror = () => reject(new Error('Could not process image file.'))
      image.onload = () => {
        const scale = Math.min(1, MAX_IMAGE_DIMENSION / Math.max(image.width, image.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.round(image.width * scale))
        canvas.height = Math.max(1, Math.round(image.height * scale))

        const context = canvas.getContext('2d')
        if (!context) {
          reject(new Error('Image compression is not available in this browser.'))
          return
        }

        context.drawImage(image, 0, 0, canvas.width, canvas.height)

        let quality = 0.82
        let dataUrl = canvas.toDataURL('image/jpeg', quality)
        while (dataUrl.length > MAX_FIRESTORE_IMAGE_LENGTH && quality > 0.38) {
          quality -= 0.12
          dataUrl = canvas.toDataURL('image/jpeg', quality)
        }

        resolve(dataUrl)
      }

      image.src = String(reader.result)
    }

    reader.readAsDataURL(file)
  })
}

export default function ProductsPage() {
  const [showModal, setShowModal] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [form, setForm] = useState<ProductForm>(emptyForm)
  const [uploadedImg, setUploadedImg] = useState<string | null>(null)
  const [fileName, setFileName] = useState('')
  const [previewSrc, setPreviewSrc] = useState('')
  const [saving, setSaving] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/api/products`)
      if (!response.ok) throw new Error('Failed to fetch products')

      const data = await response.json()
      setProducts(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Product load failed:', err)
    }
  }

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const result = await resizeImage(file)
      setUploadedImg(result)
      setPreviewSrc(result)
      setFileName(file.name)
      setForm((current) => ({ ...current, imageUrl: '' }))
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not upload image.'
      alert(message)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  const closeModal = () => {
    setShowModal(false)
    setForm(emptyForm)
    setUploadedImg(null)
    setFileName('')
    setPreviewSrc('')
    setSaving(false)
    if (fileRef.current) fileRef.current.value = ''
  }

  const saveProduct = async () => {
    if (!form.name.trim() || !form.price.trim()) {
      alert('Name and price are required!')
      return
    }

    const price = Number(form.price)
    if (Number.isNaN(price) || price <= 0) {
      alert('Please enter a valid price.')
      return
    }

    const image = uploadedImg || form.imageUrl.trim() || DEFAULT_IMAGE
    const description = form.desc.trim()
    const newProduct = {
      name: form.name.trim(),
      price,
      category: form.category || 'other',
      occasion: form.occasion,
      care: form.care,
      description,
      desc: description,
      image,
      imgSrc: image,
      tags: [form.category, form.occasion, form.care].filter(Boolean),
    }

    setSaving(true)
    try {
      const response = await authFetch('/api/products/add', {
        method: 'POST',
        body: JSON.stringify(newProduct),
      })
      const result = await response.json().catch(() => ({}))

      if (response.status === 401) {
        throw new Error('Your session expired. Please sign in again.')
      }

      if (response.status === 403) {
        throw new Error(result.error || 'Vendor access required.')
      }

      if (!response.ok) {
        throw new Error(result.error || 'Failed to save product')
      }

      if (result.product) {
        setProducts((current) => [result.product, ...current])
      } else {
        await loadProducts()
      }
      closeModal()
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error saving product.'
      if (message.toLowerCase().includes('session expired')) {
        logout('/vendor/login')
        return
      }
      alert(message)
      setSaving(false)
    }
  }

  const deleteProduct = async (id: string) => {
    if (!confirm('Delete this product permanently?')) return

    try {
      const response = await authFetch(`/api/products/${id}`, {
        method: 'DELETE',
      })

      const result = await response.json().catch(() => ({}))

      if (response.status === 401) {
        logout('/vendor/login')
        return
      }

      if (response.status === 403) {
        throw new Error(result.error || 'Vendor access required.')
      }

      if (!response.ok) throw new Error(result.error || 'Failed to delete product')
      setProducts((current) => current.filter((product) => product.id !== id))
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error deleting product.'
      alert(message)
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ fontSize: '14px', color: '#9D825D', fontWeight: 600 }}>{products.length} Items in Catalog</div>
        <button
          type="button"
          style={{ background: '#674F2D', color: '#fff', fontSize: '13px', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, border: 'none' }}
          onClick={() => setShowModal(true)}
        >
          + Add product
        </button>
      </div>

      <div className="prod-grid">
        {products.map((product) => (
          <div key={product.id} className="prod-card" style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => deleteProduct(product.id)}
              aria-label={`Delete ${product.name}`}
              style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(255,255,255,0.9)', color: '#ff4d4d', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '14px', border: '1px solid #ff4d4d', fontWeight: 'bold', zIndex: 5 }}
            >
              x
            </button>

            <div className="prod-card-img">
              <img src={getProductImage(product)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={product.name} />
            </div>
            <div className="prod-card-name">{product.name}</div>
            <div className="prod-card-price">Rs. {Number(product.price).toLocaleString('en-IN')}</div>
            <div style={{ fontSize: '10px', color: '#674F2D', marginTop: '4px' }}>{getCategoryLabel(product.category)}</div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay open" onClick={(e) => { if (e.target === e.currentTarget) closeModal() }}>
          <div className="modal-box" style={{ maxWidth: '500px', width: '95%' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{ fontSize: '18px', fontWeight: 700, color: '#3A2810' }}>Add New Product</span>
              <button type="button" onClick={closeModal} style={{ cursor: 'pointer', color: '#9D825D', fontSize: '24px', border: 'none', background: 'transparent' }}>&times;</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ gridColumn: '1/-1' }}>
                <label className="m-label">Product name *</label>
                <input className="modal-input" type="text" value={form.name} onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))} />
              </div>
              <div>
                <label className="m-label">Price (Rs.) *</label>
                <input className="modal-input" type="number" min="1" value={form.price} onChange={(e) => setForm((current) => ({ ...current, price: e.target.value }))} />
              </div>
              <div>
                <label className="m-label">Category</label>
                <select className="modal-select" value={form.category} onChange={(e) => setForm((current) => ({ ...current, category: e.target.value }))}>
                  <option value="">Select category</option>
                  <option value="flowers">Flowers</option>
                  <option value="hampers">Gift Hampers</option>
                  <option value="chocolates">Chocolates</option>
                  <option value="candles">Candles</option>
                  <option value="soft_toys">Soft Toys</option>
                  <option value="personalized">Personalized</option>
                  <option value="trophies">Trophies</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="m-label">Occasion</label>
                <select className="modal-select" value={form.occasion} onChange={(e) => setForm((current) => ({ ...current, occasion: e.target.value }))}>
                  <option value="">Select occasion</option>
                  <option value="birthday">Birthday</option>
                  <option value="anniversary">Anniversary</option>
                  <option value="valentine">Valentine's Day</option>
                  <option value="wedding">Wedding</option>
                  <option value="diwali">Diwali</option>
                  <option value="holi">Holi</option>
                  <option value="raksha_bandhan">Raksha Bandhan</option>
                  <option value="mothers_day">Mother's Day</option>
                  <option value="corporate">Corporate</option>
                  <option value="general">General</option>
                </select>
              </div>
              <div>
                <label className="m-label">Care level</label>
                <select className="modal-select" value={form.care} onChange={(e) => setForm((current) => ({ ...current, care: e.target.value }))}>
                  <option value="">Select care level</option>
                  <option value="low">Low - No maintenance</option>
                  <option value="medium">Medium - Some care needed</option>
                  <option value="high">High - Daily care needed</option>
                </select>
              </div>
              <div style={{ gridColumn: '1/-1' }}>
                <label className="m-label">Description</label>
                <textarea className="modal-input" rows={2} value={form.desc} onChange={(e) => setForm((current) => ({ ...current, desc: e.target.value }))} />
              </div>

              <div style={{ gridColumn: '1/-1' }}>
                <label className="m-label">Product image</label>
                <div className="upload-zone" onClick={() => fileRef.current?.click()} style={{ border: '2px dashed #EDE0C8', borderRadius: '8px', padding: '15px', textAlign: 'center', cursor: 'pointer', background: '#FDFBF7' }}>
                  <input ref={fileRef} type="file" hidden onChange={handleFile} accept="image/*" />
                  {previewSrc ? <img src={previewSrc} style={{ maxHeight: '60px' }} alt="Preview" /> : <p style={{ color: '#9D825D', fontSize: '12px' }}>Click to upload from device</p>}
                </div>
                {fileName && <p style={{ margin: '6px 0 0', color: '#674F2D', fontSize: '11px' }}>{fileName}</p>}
                <input className="modal-input" style={{ marginTop: '8px' }} type="text" placeholder="or paste URL" value={form.imageUrl} onChange={(e) => setForm((current) => ({ ...current, imageUrl: e.target.value }))} />
              </div>

              <div style={{ gridColumn: '1/-1', display: 'flex', gap: '12px', marginTop: '10px' }}>
                <button type="button" onClick={closeModal} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #EDE0C8', cursor: 'pointer' }}>Cancel</button>
                <button type="button" onClick={saveProduct} disabled={saving} style={{ flex: 2, padding: '10px', borderRadius: '8px', border: 'none', background: saving ? '#B8A487' : '#9D825D', color: '#fff', fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer' }}>
                  {saving ? 'Saving...' : 'Save product'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
