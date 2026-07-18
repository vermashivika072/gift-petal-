'use client'

import { useEffect, useRef, useState } from 'react'
import { authFetch } from '@/lib/auth'

interface Order {
  id: string
  amount?: number
  status?: string
  customerEmail?: string
  customerName?: string
}

export default function DashboardPage() {
  const revenueRef = useRef<HTMLCanvasElement>(null)
  const donutRef = useRef<HTMLCanvasElement>(null)
  const revenueChart = useRef<any>(null)
  const donutChart = useRef<any>(null)

  const [metrics, setMetrics] = useState({ revenue: 0, orders: 0, customers: 0, pending: 0 })
  const [recentOrders, setRecentOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [authMessage, setAuthMessage] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const orderRes = await authFetch('/api/orders')
        const payload = await orderRes.json().catch(() => ([]))

        if (orderRes.status === 401) {
          setAuthMessage('Your session expired. Please sign in again.')
          return
        }

        if (orderRes.status === 403) {
          setAuthMessage('Vendor access is required to view order analytics.')
          return
        }

        if (!orderRes.ok) {
          throw new Error(payload.error || 'Failed to load dashboard data')
        }

        const orders = Array.isArray(payload) ? payload : []
        const totalRevenue = orders.reduce((sum: number, current: Order) => sum + (Number(current.amount) || 0), 0)
        const uniqueCustomers = new Set(
          orders
            .map((order: Order) => order.customerEmail)
            .filter(Boolean)
        ).size
        const pendingOrders = orders.filter((order: Order) => order.status && order.status !== 'Paid').length

        setMetrics({
          revenue: totalRevenue,
          orders: orders.length,
          customers: uniqueCustomers,
          pending: pendingOrders,
        })
        setRecentOrders(orders.slice(0, 5))
        setAuthMessage('')
      } catch (error) {
        console.error('Dashboard fetch error:', error)
        setAuthMessage('Could not load dashboard metrics right now.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  useEffect(() => {
    let Chart: any

    const loadCharts = async () => {
      const mod = await import('chart.js')
      Chart = mod.Chart
      mod.Chart.register(...mod.registerables)

      if (revenueRef.current && !revenueChart.current) {
        revenueChart.current = new Chart(revenueRef.current, {
          type: 'line',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
              label: 'Revenue',
              data: [28000, 32000, 27000, 41000, 38000, 45000, 42000, 50000, 46000, 55000, 48000, metrics.revenue || 62000],
              borderColor: '#9D825D',
              backgroundColor: 'rgba(157,130,93,0.15)',
              fill: true,
              tension: 0.45,
              pointRadius: 4,
              pointBackgroundColor: '#674F2D',
              pointBorderColor: '#9D825D',
              pointBorderWidth: 2,
              borderWidth: 2.5,
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { ticks: { color: '#9D825D', font: { size: 9 } }, grid: { color: '#EDE0C8' } },
              y: { ticks: { color: '#9D825D', font: { size: 9 }, callback: (value: any) => `Rs.${Math.round(value / 1000)}k` }, grid: { color: '#EDE0C8' } },
            },
          },
        })
      }

      if (donutRef.current && !donutChart.current) {
        donutChart.current = new Chart(donutRef.current, {
          type: 'doughnut',
          data: {
            labels: ['Paid', 'Pending', 'Draft'],
            datasets: [{
              data: [Math.max(metrics.orders - metrics.pending, 0), metrics.pending || 0, metrics.orders ? 0 : 1],
              backgroundColor: ['#4ade80', '#fde68a', '#e5e7eb'],
              borderWidth: 0,
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            cutout: '65%',
          },
        })
      }
    }

    loadCharts()

    return () => {
      revenueChart.current?.destroy()
      revenueChart.current = null
      donutChart.current?.destroy()
      donutChart.current = null
    }
  }, [metrics])

  return (
    <div className="p-6 bg-[#fdfaf4] min-h-screen">
      <div className="metrics grid grid-cols-4 gap-4 mb-8">
        <div className="mcard p-4 bg-white rounded-2xl shadow-sm border border-[#EDE0C8]">
          <div className="mcard-label text-[#9D825D] text-sm">Total Revenue</div>
          <div className="mcard-val text-2xl font-bold">Rs.{(metrics.revenue / 100000).toFixed(1)}L</div>
        </div>
        <div className="mcard p-4 bg-white rounded-2xl shadow-sm border border-[#EDE0C8]">
          <div className="mcard-label text-[#9D825D] text-sm">Total Orders</div>
          <div className="mcard-val text-2xl font-bold">{metrics.orders}</div>
        </div>
        <div className="mcard p-4 bg-white rounded-2xl shadow-sm border border-[#EDE0C8]">
          <div className="mcard-label text-[#9D825D] text-sm">Customers</div>
          <div className="mcard-val text-2xl font-bold">{metrics.customers}</div>
        </div>
        <div className="mcard p-4 bg-white rounded-2xl shadow-sm border border-[#EDE0C8]">
          <div className="mcard-label text-[#9D825D] text-sm">Pending</div>
          <div className="mcard-val text-2xl font-bold">{metrics.pending}</div>
        </div>
      </div>

      {authMessage && (
        <div className="mb-6 rounded-2xl border border-[#EDE0C8] bg-white px-4 py-3 text-sm font-medium text-[#7A5E38]">
          {authMessage}
        </div>
      )}

      <div className="row2 flex gap-6 mb-8">
        <div className="stat-shell flex-1 bg-white p-6 rounded-3xl border border-[#EDE0C8]">
          <span className="stat-title font-bold text-[#674F2D]">Revenue Growth</span>
          <div className="h-[200px] mt-4">
            <canvas ref={revenueRef}></canvas>
          </div>
        </div>

        <div className="card w-1/3 bg-white p-6 rounded-3xl border border-[#EDE0C8]">
          <div className="card-title font-bold mb-4">Recent Orders</div>
          <table className="w-full text-sm">
            <tbody>
              {loading ? (
                <tr><td colSpan={3} className="text-center py-4 text-gray-400">Loading orders...</td></tr>
              ) : recentOrders.length > 0 ? recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-[#f5f5dc]">
                  <td className="py-2">{order.customerName || 'Guest'}</td>
                  <td>Rs.{Number(order.amount || 0).toLocaleString('en-IN')}</td>
                  <td>
                    <span className={`status px-2 py-1 rounded-full text-[10px] ${order.status === 'Paid' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                      {order.status || 'Pending'}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={3} className="text-center py-4 text-gray-400">No orders yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
