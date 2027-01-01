import React from 'react'

export default function Topbar() {
  return (
    <div style={{
      background:'#0d1425', borderBottom:'1px solid #1e2a47',
      padding:'10px 22px', display:'flex', alignItems:'center', gap:'14px'
    }}>
      <div>
        <div style={{ fontSize:'17px', fontWeight:700, letterSpacing:'.5px' }}>
          PHANTOM ADMIN
        </div>
        <div style={{ fontSize:'11px', color:'#8d99ad', fontFamily:'monospace' }}>
          192.168.1.1 · Local Network
        </div>
      </div>
      <div style={{ flex:1 }} />
      <div style={{ display:'flex', alignItems:'center', gap:'5px' }}>
        <div style={{
          width:'7px', height:'7px', borderRadius:'50%',
          background:'#3ecf8e', animation:'pulse 2s infinite'
        }} />
        <span style={{ fontSize:'11.5px', color:'#8d99ad' }}>Live</span>
      </div>
      <div style={{
        width:'30px', height:'30px', borderRadius:'50%',
        background:'linear-gradient(135deg,#3d8bff,#7f8cf5)',
        display:'flex', alignItems:'center', justifyContent:'center',
        fontSize:'12px', fontWeight:800, color:'#000'
      }}>D</div>
    </div>
  )
}