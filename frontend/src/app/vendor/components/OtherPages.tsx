'use client'
import { useEffect, useRef } from 'react'

export function CustomersPage() {
  return (
    <div>
      <div className="metrics" style={{gridTemplateColumns:'repeat(3,minmax(0,1fr))',marginBottom:'16px'}}>
        <div className="mcard"><div className="mcard-label">Total customers</div><div className="mcard-val">3,740</div></div>
        <div className="mcard"><div className="mcard-label">New this month</div><div className="mcard-val" style={{color:'#15803d'}}>+284</div></div>
        <div className="mcard"><div className="mcard-label">Repeat buyers</div><div className="mcard-val" style={{color:'#674F2D'}}>68%</div></div>
      </div>
      <div className="card">
        <div className="card-title">Customer list</div>
        <div className="cust-row"><div className="cust-av" style={{background:'#EDE0C8',color:'#674F2D'}}>PS</div><div style={{flex:1}}><div style={{fontSize:'12px',fontWeight:500}}>Priya Sharma</div><div style={{fontSize:'11px',color:'#9D825D'}}>priya@email.com</div></div><div style={{fontSize:'12px',color:'#7A5E38'}}>12 orders</div><div style={{marginLeft:'12px'}}><span className="status s-done">Active</span></div></div>
        <div className="cust-row"><div className="cust-av" style={{background:'#D2B48C',color:'#2A1A06'}}>RM</div><div style={{flex:1}}><div style={{fontSize:'12px',fontWeight:500}}>Rahul Mehta</div><div style={{fontSize:'11px',color:'#9D825D'}}>rahul@email.com</div></div><div style={{fontSize:'12px',color:'#7A5E38'}}>8 orders</div><div style={{marginLeft:'12px'}}><span className="status s-done">Active</span></div></div>
        <div className="cust-row"><div className="cust-av" style={{background:'#C4A882',color:'#fff'}}>AK</div><div style={{flex:1}}><div style={{fontSize:'12px',fontWeight:500}}>Anita Kapoor</div><div style={{fontSize:'11px',color:'#9D825D'}}>anita@email.com</div></div><div style={{fontSize:'12px',color:'#7A5E38'}}>5 orders</div><div style={{marginLeft:'12px'}}><span className="status s-pend">New</span></div></div>
        <div className="cust-row"><div className="cust-av" style={{background:'#674F2D',color:'#E4D5B4'}}>VP</div><div style={{flex:1}}><div style={{fontSize:'12px',fontWeight:500}}>Vikram Patel</div><div style={{fontSize:'11px',color:'#9D825D'}}>vikram@email.com</div></div><div style={{fontSize:'12px',color:'#7A5E38'}}>20 orders</div><div style={{marginLeft:'12px'}}><span className="status s-done">VIP</span></div></div>
        <div className="cust-row"><div className="cust-av" style={{background:'#9D825D',color:'#fff'}}>SR</div><div style={{flex:1}}><div style={{fontSize:'12px',fontWeight:500}}>Sneha Rao</div><div style={{fontSize:'11px',color:'#9D825D'}}>sneha@email.com</div></div><div style={{fontSize:'12px',color:'#7A5E38'}}>3 orders</div><div style={{marginLeft:'12px'}}><span className="status s-pend">New</span></div></div>
      </div>
    </div>
  )
}

export function AnalyticsPage() {
  const salesRef = useRef<HTMLCanvasElement>(null)
  const trafficRef = useRef<HTMLCanvasElement>(null)
  const salesChart = useRef<any>(null)
  const trafficChart = useRef<any>(null)

  useEffect(() => {
    const load = async () => {
      const mod = await import('chart.js')
      mod.Chart.register(...mod.registerables)
      if (salesRef.current && !salesChart.current) {
        salesChart.current = new mod.Chart(salesRef.current, {
          type:'line',
          data:{labels:['Nov','Dec','Jan','Feb','Mar','Apr'],datasets:[{data:[38000,62000,41000,55000,48000,70000],borderColor:'#9D825D',backgroundColor:'rgba(157,130,93,0.12)',fill:true,tension:0.45,pointRadius:4,pointBackgroundColor:'#674F2D',pointBorderColor:'#9D825D',pointBorderWidth:2,borderWidth:2.5}]},
          options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#9D825D',font:{size:9}},grid:{color:'#EDE0C8'},border:{color:'#D2B48C'}},y:{ticks:{color:'#9D825D',font:{size:9},callback:(v:any)=>Math.round(v/1000)+'k'},grid:{color:'#EDE0C8'},border:{color:'#D2B48C'}}}}
        })
      }
      if (trafficRef.current && !trafficChart.current) {
        trafficChart.current = new mod.Chart(trafficRef.current, {
          type:'bar',
          data:{labels:['Organic','Direct','Social','Email','Referral'],datasets:[{data:[42,28,18,8,4],backgroundColor:['#9D825D','#674F2D','#B08A60','#C4A882','#7A5E38'],borderRadius:4}]},
          options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#9D825D',font:{size:9}},grid:{color:'#EDE0C8'},border:{color:'#D2B48C'}},y:{ticks:{color:'#9D825D',font:{size:9},callback:(v:any)=>v+'%'},grid:{color:'#EDE0C8'},border:{color:'#D2B48C'}}}}
        })
      }
    }
    load()
    return () => {
      salesChart.current?.destroy(); salesChart.current = null
      trafficChart.current?.destroy(); trafficChart.current = null
    }
  }, [])

  return (
    <div>
      <div className="metrics" style={{gridTemplateColumns:'repeat(4,minmax(0,1fr))',marginBottom:'16px'}}>
        <div className="mcard"><div className="mcard-label">Conversion rate</div><div className="mcard-val">3.8%</div><div className="mcard-sub up">+0.4%</div></div>
        <div className="mcard"><div className="mcard-label">Avg order value</div><div className="mcard-val">₹824</div><div className="mcard-sub up">+₹62</div></div>
        <div className="mcard"><div className="mcard-label">AI recommendations</div><div className="mcard-val">41%</div><div className="mcard-sub up">+6% clicked</div></div>
        <div className="mcard"><div className="mcard-label">Voice search uses</div><div className="mcard-val">1,204</div><div className="mcard-sub up">+22%</div></div>
      </div>
      <div className="row2">
        <div className="card">
          <div className="card-title">Sales trend — last 6 months</div>
          <div className="chart-wrap" style={{height:'200px'}}><canvas ref={salesRef} role="img" aria-label="Sales trend line chart"></canvas></div>
        </div>
        <div className="card">
          <div className="card-title">Traffic sources</div>
          <div className="chart-wrap" style={{height:'200px'}}><canvas ref={trafficRef} role="img" aria-label="Traffic sources bar chart"></canvas></div>
        </div>
      </div>
    </div>
  )
}

export function SupportPage() {
  return (
    <div>
      <div className="support-cards">
        <div className="mcard"><div className="mcard-label">Open tickets</div><div className="mcard-val" style={{color:'#b91c1c'}}>14</div></div>
        <div className="mcard"><div className="mcard-label">Resolved today</div><div className="mcard-val" style={{color:'#15803d'}}>28</div></div>
        <div className="mcard"><div className="mcard-label">Avg response time</div><div className="mcard-val">4.2m</div></div>
      </div>
      <div className="card">
        <div className="card-title">Support tickets</div>
        <div className="ticket-row"><span style={{color:'#7A5E38',flex:1}}>#T-501 — Order not received (Priya S.)</span><span className="priority p-high">High</span><span style={{fontSize:'11px',color:'#B08A60',marginLeft:'10px'}}>2h ago</span></div>
        <div className="ticket-row"><span style={{color:'#7A5E38',flex:1}}>#T-500 — Wrong item delivered (Rahul M.)</span><span className="priority p-high">High</span><span style={{fontSize:'11px',color:'#B08A60',marginLeft:'10px'}}>3h ago</span></div>
        <div className="ticket-row"><span style={{color:'#7A5E38',flex:1}}>#T-499 — Payment failed (Anita K.)</span><span className="priority p-med">Medium</span><span style={{fontSize:'11px',color:'#B08A60',marginLeft:'10px'}}>5h ago</span></div>
        <div className="ticket-row"><span style={{color:'#7A5E38',flex:1}}>#T-498 — Tracking not updating (Vikram P.)</span><span className="priority p-med">Medium</span><span style={{fontSize:'11px',color:'#B08A60',marginLeft:'10px'}}>6h ago</span></div>
        <div className="ticket-row"><span style={{color:'#7A5E38',flex:1}}>#T-497 — Request for invoice (Sneha R.)</span><span className="priority p-low">Low</span><span style={{fontSize:'11px',color:'#B08A60',marginLeft:'10px'}}>8h ago</span></div>
        <div className="ticket-row"><span style={{color:'#7A5E38',flex:1}}>#T-496 — Product query (Arjun N.)</span><span className="priority p-low">Low</span><span style={{fontSize:'11px',color:'#B08A60',marginLeft:'10px'}}>10h ago</span></div>
      </div>
    </div>
  )
}

export function SettingsPage() {
  return (
    <div className="row2">
      <div className="card">
        <div className="card-title">Store settings</div>
        <div style={{display:'flex',flexDirection:'column',gap:'12px',marginTop:'4px'}}>
          <div><div style={{fontSize:'11px',color:'#9D825D',marginBottom:'4px'}}>Store name</div><div style={{background:'#EDE0C8',border:'0.5px solid #C4A882',borderRadius:'6px',padding:'7px 10px',fontSize:'12px',color:'#3A2810'}}>Gift Petals India</div></div>
          <div><div style={{fontSize:'11px',color:'#9D825D',marginBottom:'4px'}}>Currency</div><div style={{background:'#EDE0C8',border:'0.5px solid #C4A882',borderRadius:'6px',padding:'7px 10px',fontSize:'12px',color:'#3A2810'}}>INR (₹)</div></div>
          <div><div style={{fontSize:'11px',color:'#9D825D',marginBottom:'4px'}}>Payment gateway</div><div style={{background:'#EDE0C8',border:'0.5px solid #C4A882',borderRadius:'6px',padding:'7px 10px',fontSize:'12px',color:'#3A2810'}}>Razorpay</div></div>
          <div><div style={{fontSize:'11px',color:'#9D825D',marginBottom:'4px'}}>AI recommendations</div><div style={{display:'flex',alignItems:'center',gap:'8px'}}><div style={{width:'36px',height:'18px',background:'#9D825D',borderRadius:'9px',position:'relative',cursor:'pointer'}}><div style={{width:'14px',height:'14px',background:'#fff',borderRadius:'50%',position:'absolute',top:'2px',right:'2px'}}></div></div><span style={{fontSize:'11px',color:'#4ade80'}}>Enabled</span></div></div>
          <div><div style={{fontSize:'11px',color:'#9D825D',marginBottom:'4px'}}>Voice search</div><div style={{display:'flex',alignItems:'center',gap:'8px'}}><div style={{width:'36px',height:'18px',background:'#9D825D',borderRadius:'9px',position:'relative',cursor:'pointer'}}><div style={{width:'14px',height:'14px',background:'#fff',borderRadius:'50%',position:'absolute',top:'2px',right:'2px'}}></div></div><span style={{fontSize:'11px',color:'#4ade80'}}>Enabled</span></div></div>
        </div>
      </div>
      <div className="card">
        <div className="card-title">Admin profile</div>
        <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'16px'}}>
          <div className="uav" style={{width:'48px',height:'48px',fontSize:'16px'}}>A</div>
          <div><div style={{fontSize:'14px',fontWeight:500}}>Admin User</div><div style={{fontSize:'12px',color:'#9D825D'}}>admin@giftpetals.in</div></div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
          <div><div style={{fontSize:'11px',color:'#9D825D',marginBottom:'4px'}}>Role</div><div style={{fontSize:'12px',color:'#3A2810'}}>Super Admin</div></div>
          <div><div style={{fontSize:'11px',color:'#9D825D',marginBottom:'4px'}}>Last login</div><div style={{fontSize:'12px',color:'#3A2810'}}>18 Apr 2026, 9:14 AM</div></div>
          <div><div style={{fontSize:'11px',color:'#9D825D',marginBottom:'4px'}}>2FA</div><span className="status s-done">Enabled</span></div>
        </div>
      </div>
    </div>
  )
}
