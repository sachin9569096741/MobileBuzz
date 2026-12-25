import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Filter, LayoutDashboard, MessageCircle, Search, Users, Wrench } from 'lucide-react';
import Logo from '../components/Logo.jsx';

const KEY = 'mobilebuzz_leads';
const readLeads = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };

export default function CRM() {
  const [leads, setLeads] = useState(readLeads);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [active, setActive] = useState('Leads');
  const statuses = ['New','Contacted','Booked','Completed','Lost'];
  const filtered = useMemo(() => leads.filter(l => {
    const q = query.toLowerCase();
    return (!q || [l.name,l.phone,l.brand,l.model,l.issue].join(' ').toLowerCase().includes(q)) && (status==='All' || (l.status || 'New')===status);
  }), [leads,query,status]);
  const updateStatus = (id, next) => {
    const updated = leads.map(l => l.id===id ? {...l,status:next} : l);
    setLeads(updated); localStorage.setItem(KEY, JSON.stringify(updated));
  };
  const exportCSV = () => {
    const rows = [['Name','Phone','Brand','Model','Issue','Address','Status','Created','Source'], ...filtered.map(l=>[l.name,l.phone,l.brand,l.model,l.issue,l.address,l.status||'New',l.createdAt,l.source])];
    const csv = rows.map(row=>row.map(v=>`"${String(v||'').replaceAll('"','""')}"`).join(',')).join('\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='mobilebuzz-leads.csv';a.click();URL.revokeObjectURL(a.href);
  };
  const count = (s) => leads.filter(l=>(l.status||'New')===s).length;
  return <div className="crm-shell"><aside className="crm-sidebar"><Logo variant="dark"/><div className="crm-side-label">WORKSPACE</div><button className="crm-nav active" onClick={()=>setActive('Leads')}><Users size={18}/> Leads</button><button className="crm-nav" onClick={()=>setActive('Overview')}><LayoutDashboard size={18}/> Overview</button><button className="crm-nav" onClick={()=>setActive('Repairs')}><Wrench size={18}/> Repairs</button><div className="crm-sidebar-bottom"><Link to="/"><ArrowLeft size={16}/> Back to website</Link><small>MobileBuzz CRM · Demo</small></div></aside>
    <main className="crm-main"><header className="crm-topbar"><div><span className="eyebrow">MOBILEBUZZ WORKSPACE</span><h1>{active==='Leads'?'Lead management':active}</h1></div><button className="button button-primary" onClick={exportCSV}><Download size={16}/> Export CSV</button></header>
      <div className="crm-stats"><div><span>Total leads</span><strong>{leads.length}</strong><small>All captured enquiries</small></div><div><span>New</span><strong>{count('New')}</strong><small>Need follow-up</small></div><div><span>Booked</span><strong>{count('Booked')}</strong><small>Repair appointments</small></div><div><span>Completed</span><strong>{count('Completed')}</strong><small>Closed successfully</small></div></div>
      <section className="crm-panel"><div className="crm-panel-head"><div><h2>Website enquiries</h2><p>Leads captured from the MobileBuzz booking form.</p></div><span className="crm-total">{filtered.length} records</span></div><div className="crm-toolbar"><div className="crm-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, phone, device..."/></div><div className="crm-filter"><Filter size={16}/><select value={status} onChange={e=>setStatus(e.target.value)}><option>All</option>{statuses.map(s=><option key={s}>{s}</option>)}</select></div></div>
      {filtered.length ? <div className="crm-table-wrap"><table className="crm-table"><thead><tr><th>Customer</th><th>Device</th><th>Issue</th><th>Source</th><th>Received</th><th>Status</th><th>Contact</th></tr></thead><tbody>{filtered.map(l=><tr key={l.id}><td><b>{l.name}</b><small>{l.phone}</small></td><td>{l.brand}<small>{l.model}</small></td><td className="issue-cell">{l.issue}</td><td>{l.source||'Website'}</td><td>{new Date(l.createdAt).toLocaleDateString('en-IN')}</td><td><select className={`status-select status-${(l.status||'New').toLowerCase()}`} value={l.status||'New'} onChange={e=>updateStatus(l.id,e.target.value)}>{statuses.map(s=><option key={s}>{s}</option>)}</select></td><td><a className="crm-whatsapp" href={`https://wa.me/91${String(l.phone).replace(/\D/g,'').slice(-10)}`} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Chat</a></td></tr>)}</tbody></table></div> : <div className="crm-empty"><Users size={30}/><h3>No leads found</h3><p>New website booking requests will appear here.</p><Link to="/">Open website <ArrowLeft size={14}/></Link></div>}</section>
      <p className="crm-disclaimer">Demo CRM: leads are stored in this browser only. Connect the FastAPI backend and database for shared, production-ready lead management.</p>
    </main></div>;
}
