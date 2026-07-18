'use client'

import Image from 'next/image'
import Link from 'next/link'

interface SidebarProps {
  activePage: string
  onNavigate: (page: string) => void
}

export default function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <div className="sidebar" style={{ backgroundColor: '#674f2d', borderRight: '1px solid #EDE0C8' }}>
      
      <div className="logo-area" style={{ cursor: 'pointer' }}>
        <Link href="/">
          <Image 
            src="/gp-logo.png"       
            alt="Gift Petals Logo"  
            width={60}             
            height={60}            
            priority               
            className="logo-img"   
        />
        </Link>
      </div>

      {/* Dashboard */}
      <div className={`nav ${activePage === 'dashboard' ? 'active' : ''}`} onClick={() => onNavigate('dashboard')}>
        <svg fill="none" viewBox="0 0 24 24" stroke={activePage === 'dashboard' ? '#C8A96E' : '#9D825D'} strokeWidth="1.8">
          <rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/>
          <rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>
        </svg>
        <span className="nav-label" style={{ color: activePage === 'dashboard' ? '#C8A96E' : '#9D825D' }}>Dashboard</span>
      </div>

      {/* Orders */}
      <div className={`nav ${activePage === 'orders' ? 'active' : ''}`} onClick={() => onNavigate('orders')}>
        <svg fill="none" viewBox="0 0 24 24" stroke={activePage === 'orders' ? '#C8A96E' : '#9D825D'} strokeWidth="1.8">
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
          <rect x="9" y="3" width="6" height="4" rx="1"/>
          <line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>
        </svg>
        <span className="nav-label" style={{ color: activePage === 'orders' ? '#C8A96E' : '#9D825D' }}>Orders</span>
      </div>

      {/* Products */}
      <div className={`nav ${activePage === 'products' ? 'active' : ''}`} onClick={() => onNavigate('products')}>
        <svg fill="none" viewBox="0 0 24 24" stroke={activePage === 'products' ? '#C8A96E' : '#9D825D'} strokeWidth="1.8">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <span className="nav-label" style={{ color: activePage === 'products' ? '#C8A96E' : '#9D825D' }}>Products</span>
      </div>

      {/* Customers */}
      <div className={`nav ${activePage === 'customers' ? 'active' : ''}`} onClick={() => onNavigate('customers')}>
        <svg fill="none" viewBox="0 0 24 24" stroke={activePage === 'customers' ? '#C8A96E' : '#9D825D'} strokeWidth="1.8">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
        <span className="nav-label" style={{ color: activePage === 'customers' ? '#C8A96E' : '#9D825D' }}>Customers</span>
      </div>

      <div className="sep"></div>

      {/* Analytics */}
      <div className={`nav ${activePage === 'analytics' ? 'active' : ''}`} onClick={() => onNavigate('analytics')}>
        <svg fill="none" viewBox="0 0 24 24" stroke={activePage === 'analytics' ? '#C8A96E' : '#9D825D'} strokeWidth="1.8">
          <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
        </svg>
        <span className="nav-label" style={{ color: activePage === 'analytics' ? '#C8A96E' : '#9D825D' }}>Analytics</span>
      </div>

      {/* Support */}
      <div className={`nav ${activePage === 'support' ? 'active' : ''}`} onClick={() => onNavigate('support')} style={{position:'relative'}}>
        <svg fill="none" viewBox="0 0 24 24" stroke={activePage === 'support' ? '#C8A96E' : '#9D825D'} strokeWidth="1.8">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 11a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 0h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 7.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
        <span className="nav-label" style={{ color: activePage === 'support' ? '#C8A96E' : '#9D825D' }}>Support</span>
      </div>

      <div className="nav-bot">
        {/* Settings */}
        <div className={`nav ${activePage === 'settings' ? 'active' : ''}`} onClick={() => onNavigate('settings')}>
          <svg fill="none" viewBox="0 0 24 24" stroke={activePage === 'settings' ? '#C8A96E' : '#9D825D'} strokeWidth="1.8">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
          <span className="nav-label" style={{ color: activePage === 'settings' ? '#C8A96E' : '#9D825D' }}>Settings</span>
        </div>
        <div className="uav">A</div>
      </div>
    </div>
  )
}