'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from './Sidebar'
import DashboardPage from './DashboardPage'
import OrdersPage from './OrdersPage'
import ProductsPage from './ProductsPage'
import * as OtherPages from './OtherPages'
import { getCurrentUser, isVendor, logout } from '@/lib/auth'

const titles: Record<string, string> = {
  dashboard: 'Dashboard',
  orders: 'Orders',
  products: 'Products',
  customers: 'Customers',
  analytics: 'Analytics',
  support: 'Support / Calls',
  settings: 'Settings',
}

const vendorLoginHref = '/vendor/login?redirect=%2Fvendor'

export default function AdminPanel() {
  const router = useRouter()
  const [activePage, setActivePage] = useState('dashboard')
  const [authChecked, setAuthChecked] = useState(false)
  const [currentUser, setCurrentUser] = useState<{ name?: string; email?: string; role?: string } | null>(null)

  useEffect(() => {
    let cancelled = false

    const checkAccess = async () => {
      try {
        const user = await getCurrentUser()
        if (cancelled) return

        if (!isVendor(user)) {
          router.replace(vendorLoginHref)
          return
        }

        setCurrentUser(user)
        setAuthChecked(true)
      } catch (error) {
        if (!cancelled) {
          router.replace(vendorLoginHref)
        }
      }
    }

    checkAccess()

    return () => {
      cancelled = true
    }
  }, [router])

  const renderPage = () => {
    const { CustomersPage, AnalyticsPage, SupportPage, SettingsPage } = OtherPages as any

    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />
      case 'orders':
        return <OrdersPage />
      case 'products':
        return <ProductsPage />
      case 'customers':
        return CustomersPage ? <CustomersPage /> : <div className="p-4">Customers coming soon...</div>
      case 'analytics':
        return AnalyticsPage ? <AnalyticsPage /> : <div className="p-4">Analytics coming soon...</div>
      case 'support':
        return SupportPage ? <SupportPage /> : <div className="p-4">Support system loading...</div>
      case 'settings':
        return SettingsPage ? <SettingsPage /> : <div className="p-4">Settings loading...</div>
      default:
        return <DashboardPage />
    }
  }

  if (!authChecked) {
    return (
      <div className="wrap">
        <div className="main" style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}>
          <div style={{ color: '#7A5E38', fontWeight: 600 }}>Checking vendor access...</div>
        </div>
      </div>
    )
  }

  const avatarText = currentUser?.name?.charAt(0)?.toUpperCase() || 'V'

  return (
    <div className="wrap">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <div className="main">
        <div className="topbar">
          <div className="page-title">{titles[activePage]}</div>
          <div className="tb-right">
            <div className="search">
              <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="#9D825D" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              Search...
            </div>
            <div className="notif" style={{ position: 'relative' }}>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#9D825D" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <div style={{ position: 'absolute', top: '0px', right: '0px', width: '6px', height: '6px', background: '#ef4444', borderRadius: '50%', border: '1px solid #EDE0C8' }}></div>
            </div>
            <div style={{ fontSize: '12px', color: '#7A5E38', fontWeight: 500 }}>
              {currentUser?.name || 'Vendor'} ({currentUser?.role || 'vendor'})
            </div>
            <button
              type="button"
              onClick={() => logout('/vendor/login')}
              style={{ border: '1px solid #EDE0C8', background: '#fff', color: '#7A5E38', borderRadius: '999px', padding: '7px 12px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
            >
              Sign out
            </button>
            <div className="uav" style={{ width: '28px', height: '28px', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{avatarText}</div>
          </div>
        </div>

        <div className="content">
          {renderPage()}
        </div>
      </div>
    </div>
  )
}
