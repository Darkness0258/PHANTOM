import React, { useEffect, useState } from 'react'
import axios from 'axios'

const ping = async (port: number) => {
  const t = performance.now()
  try { await axios.get(`http://localhost:${port}/health`, { timeout: 3000 }); return Math.max(1, Math.round(performance.now() - t)) }
  catch { return null }
}
const mean = (d: any[] | null, k: string) => d?.length ? Math.round(d.reduce((n, x) => n + x[k], 0) / d.length) : null
const busy = (d: any) => d.cpu_usage > 80 || d.ram_percent > 85

function Area({ data, color, max = 100 }: { data: number[]; color: string; max?: number }) {
  if (data.length < 2) return <div className="empty">Waiting for data</div>
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 300},${80 - Math.min(v / max, 1) * 72}`).join(' ')
  return <svg viewBox="0 0 300 80" preserveAspectRatio="none" width="100%" height="80" aria-hidden><polygon points={`0,80 ${pts} 300,80`} fill={color} opacity=".18" /><polyline points={pts} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>
}

function Topology({ devices, online }: { devices: any[]; online: boolean }) {
  const nodes = devices.slice(0, 8)
  return (
    <svg viewBox="0 0 520 270" width="100%" style={{ maxHeight: 300 }} role="img" aria-label={`Map of ${nodes.length} devices connected to core`}>
      {nodes.map((d, i) => {
        const a = (i / nodes.length) * 2 * Math.PI - Math.PI / 2
        const x = 260 + 200 * Math.cos(a), y = 130 + 100 * Math.sin(a), c = busy(d) ? '#ffb454' : '#46e6ad'
        return <g key={d.id}><line x1="260" y1="130" x2={x} y2={y} className="link" stroke={c} /><circle cx={x} cy={y} r="9" fill={c} /><text x={x} y={y + 25} textAnchor="middle" fill="#dbe7ff" fontSize="12">{d.name}</text></g>
      })}
      <circle cx="260" cy="130" r="32" fill={online ? '#fff' : '#f26d6d'} />
      <text x="260" y="134" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0d2a66">CORE</text>
    </svg>
  )
}

export default function Home() {
  const [core, setCore] = useState<number | null>(null)
  const [ai, setAi] = useState<number | null>(null)
  const [devices, setDevices] = useState<any[] | null>(null)
  const [history, setHistory] = useState<{ cpu: number; ram: number; ms: number }[]>([])

  useEffect(() => {
    const load = async () => {
      const [c, a] = await Promise.all([ping(8000), ping(8001)])
      const d: any[] | null = await axios.get('http://localhost:8000/devices', { timeout: 3000 }).then(r => r.data.devices ?? [], () => null)
      setCore(c); setAi(a); setDevices(d)
      if (c !== null && d?.length) setHistory(h => [...h, { cpu: mean(d, 'cpu_usage')!, ram: mean(d, 'ram_percent')!, ms: c }].slice(-30))
    }
    load(); const id = setInterval(load, 5000); return () => clearInterval(id)
  }, [])

  const hot = devices?.filter(busy).length ?? 0
  const title = core === null ? 'Core is offline' : hot ? `${hot} ${hot > 1 ? 'devices need' : 'device needs'} attention` : 'Network is healthy'
  const pct = (v: number | null) => v === null ? '\u2014' : v + '%'
  const cards = [
    { label: 'Average CPU', value: pct(mean(devices, 'cpu_usage')), data: history.map(h => h.cpu), color: '#3d8bff', max: 100 },
    { label: 'Average RAM', value: pct(mean(devices, 'ram_percent')), data: history.map(h => h.ram), color: '#a58bff', max: 100 },
    { label: 'Core response', value: core === null ? '\u2014' : core + ' ms', data: history.map(h => h.ms), color: '#46e6ad', max: Math.max(...history.map(h => h.ms), 10) },
  ]

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <section className="hero">
        <div>
          <h2 style={{ fontSize: 30, lineHeight: 1.15 }}>{title}</h2>
          <p style={{ color: '#dbe7ff', marginTop: 8 }}>{devices?.length ? `${devices.length} devices reporting` : 'Start phantom-agent to map your devices.'}</p>
        </div>
        <Topology devices={devices ?? []} online={core !== null} />
      </section>
      <div className="grid">
        {cards.map(c => <div key={c.label} className="glass"><div style={{ color: '#9fb0cf' }}>{c.label}</div><div style={{ fontSize: 28, fontWeight: 600 }}>{c.value}</div><Area data={c.data} color={c.color} max={c.max} /></div>)}
      </div>
      <div className="grid">
        <div className="glass" style={{ gridColumn: 'span 2' }}>
          <div style={{ color: '#9fb0cf', marginBottom: 8 }}>Devices</div>
          {devices?.length ? devices.map(d => (
            <div key={d.id} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 40px 1fr 40px', gap: 10, alignItems: 'center', padding: '7px 0' }}>
              <span>{d.name}</span>
              <div className="bar" title="CPU"><i style={{ width: d.cpu_usage + '%', background: d.cpu_usage > 80 ? '#ffb454' : '#3d8bff' }} /></div><span>{Math.round(d.cpu_usage)}%</span>
              <div className="bar" title="RAM"><i style={{ width: d.ram_percent + '%', background: d.ram_percent > 85 ? '#ffb454' : '#a58bff' }} /></div><span>{d.ram_percent}%</span>
            </div>)) : <div className="empty">No devices yet</div>}
        </div>
        <div className="glass">
          <div style={{ color: '#9fb0cf', marginBottom: 8 }}>Services</div>
          {([['phantom-core', core], ['phantom-ai', ai]] as const).map(([n, ms]) => <div key={n} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0' }}><span>{n}</span><span style={{ color: ms === null ? '#f26d6d' : '#46e6ad' }}>{ms === null ? 'Offline' : 'Running'}</span></div>)}
        </div>
      </div>
    </div>
  )
}
