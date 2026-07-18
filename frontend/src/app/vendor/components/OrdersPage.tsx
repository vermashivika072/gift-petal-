'use client'
import { useState } from 'react'

export default function OrdersPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const filters = ['All', 'Pending', 'Shipped', 'Delivered', 'Cancelled']

  return (
    <div className="page-orders">
      <div className="metrics" style={{gridTemplateColumns:'repeat(4,minmax(0,1fr))',marginBottom:'16px'}}>
        <div className="mcard"><div className="mcard-label">Total orders</div><div className="mcard-val">1,284</div></div>
        <div className="mcard"><div className="mcard-label">Delivered</div><div className="mcard-val" style={{color:'#15803d'}}>892</div></div>
        <div className="mcard"><div className="mcard-label">In transit</div><div className="mcard-val" style={{color:'#1d4ed8'}}>245</div></div>
        <div className="mcard"><div className="mcard-label">Pending</div><div className="mcard-val" style={{color:'#b45309'}}>47</div></div>
      </div>
      <div className="o-filters">
        {filters.map(f => (
          <div key={f} className={`filter-btn ${activeFilter===f?'active':''}`} onClick={() => setActiveFilter(f)}>{f}</div>
        ))}
      </div>
      <div className="card">
        <table className="full-table">
          <tbody>
            <tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Date</th><th>Amount</th><th>Payment</th><th>Status</th></tr>
            <tr><td>#GP-1041</td><td>Priya Sharma</td><td>Gift Hamper Deluxe</td><td>10 Apr 2026</td><td>₹1,200</td><td>Razorpay</td><td><span className="status s-done">Delivered</span></td></tr>
            <tr><td>#GP-1040</td><td>Rahul Mehta</td><td>Aromatic Candle Set</td><td>10 Apr 2026</td><td>₹650</td><td>UPI</td><td><span className="status s-ship">Shipped</span></td></tr>
            <tr><td>#GP-1039</td><td>Anita Kapoor</td><td>Wooden Photo Frame</td><td>09 Apr 2026</td><td>₹850</td><td>COD</td><td><span className="status s-pend">Pending</span></td></tr>
            <tr><td>#GP-1038</td><td>Vikram Patel</td><td>Teddy Bear XL</td><td>09 Apr 2026</td><td>₹499</td><td>Card</td><td><span className="status s-done">Delivered</span></td></tr>
            <tr><td>#GP-1037</td><td>Sneha Rao</td><td>Premium Choco Box</td><td>08 Apr 2026</td><td>₹750</td><td>Razorpay</td><td><span className="status s-ship">Shipped</span></td></tr>
            <tr><td>#GP-1036</td><td>Arjun Nair</td><td>Crystal Trophy</td><td>08 Apr 2026</td><td>₹1,800</td><td>UPI</td><td><span className="status s-pend">Pending</span></td></tr>
            <tr><td>#GP-1035</td><td>Meera Joshi</td><td>Personalized Mug</td><td>07 Apr 2026</td><td>₹399</td><td>Card</td><td><span className="status s-done">Delivered</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
