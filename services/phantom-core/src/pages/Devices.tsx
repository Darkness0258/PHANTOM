import React, { useEffect, useState } from 'react'
import axios from 'axios'

interface DeviceData {
  id:           string
  name:         string
  status:       string
  cpu_usage:    number
  ram_percent:  number
  memory_used:  number
  memory_total: number
  last_seen:    string
}

export default function Devices() {
  const [devices, setDevices] = useState<DeviceData[]>([])
  const [loading, setLoading] = useState(true)

  const fetchDevices = async () => {
    try {
      const res = await axios.get('http://localhost:8000/devices')
      setDevices(res.data.devices || [])
    } catch {
      // Core offline
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDevices()
    const interval = setInterval(fetchDevices, 5000)
    return () => clearInterval(interval)
  }, [])

  const fmt = (bytes: number) =>
    (bytes / 1024 / 1024 / 1024).toFixed(1) + ' GB'

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px' }}>
        <div style={{ fontSize:'15px', fontWeight:600 }}>Live Devices</div>
        <div style={{ fontSize:'11px', color:'#8d99ad' }}>
          {devices.length} device{devices.length !== 1 ? 's' : ''} · updates every 5s
        </div>
      </div>

      {loading && (
        <div style={{ color:'#8d99ad', fontSize:'13px' }}>Connecting to phantom-core...</div>
      )}

      {!loading && devices.length === 0 && (
        <div style={{ background:'#111a2e', border:'1px solid #1e2a47', borderRadius:'6px', padding:'24px', textAlign:'center' }}>
          <div style={{ fontSize:'24px', marginBottom:'8px' }}></div>
          <div style={{ color:'#8d99ad', fontSize:'13px' }}>
            No devices reporting yet. Make sure phantom-agent is running.
          </div>
        </div>
      )}

      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'12px' }}>
        {devices.map(d => {
          const cpuColor = d.cpu_usage > 80 ? '#f26d6d' : d.cpu_usage > 50 ? '#f2b54a' : '#3ecf8e'
          const ramColor = d.ram_percent > 80 ? '#f26d6d' : d.ram_percent > 60 ? '#f2b54a' : '#7f8cf5'
          return (
            <div key={d.id} style={{ background:'#111a2e', border:'1px solid #1e2a47', borderRadius:'9px', padding:'13px 15px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'12px' }}>
                <span style={{ fontSize:'20px' }}></span>
                <div style={{ minWidth:0 }}>
                  <div style={{ fontWeight:600, fontSize:'13px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{d.name}</div>
                  <div style={{ fontSize:'10px', fontFamily:'monospace', color:'#8d99ad' }}>{d.id.slice(0,16)}...</div>
                </div>
                <div style={{ marginLeft:'auto', display:'flex', alignItems:'center', gap:'5px', flexShrink:0 }}>
                  <div style={{ width:'7px', height:'7px', borderRadius:'50%', background:'#3ecf8e' }} />
                  <span style={{ fontSize:'10px', color:'#3ecf8e' }}>LIVE</span>
                </div>
              </div>

              {/* CPU */}
              <div style={{ marginBottom:'7px' }}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:'10.5px', color:'#8d99ad', marginBottom:'3px' }}>
                  <span>CPU</span>
                  <span style={{ color:cpuColor }}>{d.cpu_usage.toFixed(1)}%</span>
                </div>
                <div style={{ height:'4px', background:'#1e2a47', borderRadius:'2px' }}>
                  <div style={{ height:'100%', width:`${Math.min(d.cpu_usage, 100)}%`, background:cpuColor, borderRadius:'2px', transition:'width .5s' }} />
                </div>
              </div>

              {/* RAM */}
              <div style={{ marginBottom:'10px' }}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:'10.5px', color:'#8d99ad', marginBottom:'3px' }}>
                  <span>RAM</span>
                  <span style={{ color:ramColor }}>{d.ram_percent}% · {fmt(d.memory_used)} / {fmt(d.memory_total)}</span>
                </div>
                <div style={{ height:'4px', background:'#1e2a47', borderRadius:'2px' }}>
                  <div style={{ height:'100%', width:`${Math.min(d.ram_percent, 100)}%`, background:ramColor, borderRadius:'2px', transition:'width .5s' }} />
                </div>
              </div>

              <div style={{ fontSize:'10px', color:'#75819a' }}>
                Last seen: {new Date(d.last_seen).toLocaleTimeString()}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}