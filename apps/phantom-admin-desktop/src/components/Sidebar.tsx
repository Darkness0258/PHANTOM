import React from 'react'
import { useAppStore } from '../store/appStore'
const NAV = [
  { id:'parental', icon:'♡', label:'Parental' },
  { id:'home',     icon:'⌂', label:'Home'       },
  { id:'map',      icon:'◈', label:'Network Map' },
  { id:'devices',  icon:'⊞', label:'Devices'     },
  { id:'ai',       icon:'◉', label:'PHANTOM AI'  },
  { id:'security', icon:'⊘', label:'Security'    },
  { id:'settings', icon:'⚙', label:'Settings'    },
  { id:'alerts', icon:'', label:'Alerts' },
]
const ICONS: Record<string, string> = {
  'Home':'M3 11l9-8 9 8v10h-6v-6H9v6H3z', 'Devices':'M3 5h18v11H3zM8 20h8M12 16v4', 'Network Map':'M12 3v6M12 9L5 17M12 9l7 8M3 17h4v4H3zM17 17h4v4h-4z',
  'PHANTOM AI':'M4 5h16v11H9l-5 4z', 'Security':'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z', 'Settings':'M4 7h16M4 17h16M9 4v6M15 14v6',
  'Alerts':'M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 21h4', 'Parental':'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-7 7-7s7 3 7 7M17 11l2 2 3-4' }

export default function Sidebar() {
  const { activePage, setPage } = useAppStore()
  return (
    <nav style={{ width:200, flexShrink:0, background:'#0d1425', borderRight:'1px solid #1e2a47', display:'flex', flexDirection:'column', padding:12, gap:4 }}>
      <div style={{ fontSize:17, fontWeight:700, letterSpacing:'.04em', padding:'8px 12px 20px' }}>PHANTOM</div>
      {NAV.map(n => (
        <button key={n.id} onClick={() => setPage(n.id)} aria-current={activePage===n.id ? 'page' : undefined}
          style={{ textAlign:'left', border:0, padding:'9px 12px', color: activePage===n.id ? '#e9edf3' : '#8d99ad', background: activePage===n.id ? 'rgba(91,157,255,.16)' : 'transparent', fontWeight: activePage===n.id ? 600 : 400 }}>
          <span style={{ display:'flex', gap:10, alignItems:'center' }}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden><path d={ICONS[n.label]} /></svg>{n.label}</span>
        </button>
      ))}
    </nav>
  )
}
