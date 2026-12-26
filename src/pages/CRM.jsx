
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  ArrowLeft,
  Download,
  Filter,
  LayoutDashboard,
  MessageCircle,
  Search,
  Users,
  Wrench,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileWarning
} from 'lucide-react';

import Logo from '../components/Logo.jsx';

const LEAD_KEY = 'mobilebuzz_leads';
const COMPLAINT_KEY = 'mobilebuzz_complaints';

const readStorage = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const leadStatuses = [
  'New',
  'Contacted',
  'Booked',
  'Completed',
  'Lost'
];

const complaintStatuses = [
  'Open',
  'Under Review',
  'In Progress',
  'Resolved',
  'Rejected'
];

const priorities = [
  'Low',
  'Medium',
  'High',
  'Critical'
];

function downloadCSV(rows, filename) {
  const csv = rows
    .map(row =>
      row.map(value =>
        `"${String(value ?? '').replaceAll('"', '""')}"`
      ).join(',')
    )
    .join('\n');

  const blob = new Blob(['\uFEFF' + csv], {
    type: 'text/csv;charset=utf-8;'
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

function formatDate(date) {
  if (!date) return '—';

  const parsed = new Date(date);

  return Number.isNaN(parsed.getTime())
    ? '—'
    : parsed.toLocaleDateString('en-IN');
}

export default function CRM() {
  const [leads, setLeads] = useState(() =>
    readStorage(LEAD_KEY)
  );

  const [complaints, setComplaints] = useState(() =>
    readStorage(COMPLAINT_KEY)
  );

  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [active, setActive] = useState('Leads');

  // Refresh the selected records from local storage.
  const refreshData = () => {
    setLeads(readStorage(LEAD_KEY));
    setComplaints(readStorage(COMPLAINT_KEY));
  };

  // Lead filtering.
  const filteredLeads = useMemo(() => {
    const q = query.toLowerCase().trim();

    return leads.filter(lead => {
      const matchesSearch =
        !q ||
        [
          lead.name,
          lead.phone,
          lead.brand,
          lead.model,
          lead.issue
        ]
          .join(' ')
          .toLowerCase()
          .includes(q);

      const matchesStatus =
        status === 'All' ||
        (lead.status || 'New') === status;

      return matchesSearch && matchesStatus;
    });
  }, [leads, query, status]);

  // Complaint filtering.
  const filteredComplaints = useMemo(() => {
    const q = query.toLowerCase().trim();

    return complaints.filter(complaint => {
      const matchesSearch =
        !q ||
        [
          complaint.complaintNo,
          complaint.customer_name,
          complaint.phone,
          complaint.email,
          complaint.category,
          complaint.description,
          complaint.repair_order_no
        ]
          .join(' ')
          .toLowerCase()
          .includes(q);

      const matchesStatus =
        status === 'All' ||
        (complaint.status || 'Open') === status;

      return matchesSearch && matchesStatus;
    });
  }, [complaints, query, status]);

  // Update lead status.
  const updateLeadStatus = (id, nextStatus) => {
    const updated = leads.map(lead =>
      lead.id === id
        ? { ...lead, status: nextStatus }
        : lead
    );

    setLeads(updated);
    localStorage.setItem(LEAD_KEY, JSON.stringify(updated));
  };

  // Update complaint fields.
  const updateComplaint = (id, field, value) => {
    const updated = complaints.map(complaint =>
      complaint.id === id
        ? { ...complaint, [field]: value }
        : complaint
    );

    setComplaints(updated);

    localStorage.setItem(
      COMPLAINT_KEY,
      JSON.stringify(updated)
    );
  };

  // Export leads.
  const exportLeads = () => {
    const rows = [
      [
        'Name',
        'Phone',
        'Brand',
        'Model',
        'Issue',
        'Address',
        'Status',
        'Created',
        'Source'
      ],
      ...filteredLeads.map(lead => [
        lead.name,
        lead.phone,
        lead.brand,
        lead.model,
        lead.issue,
        lead.address,
        lead.status || 'New',
        lead.createdAt,
        lead.source
      ])
    ];

    downloadCSV(rows, 'mobilebuzz-leads.csv');
  };

  // Export complaints.
  const exportComplaints = () => {
    const rows = [
      [
        'Complaint ID',
        'Customer Name',
        'Phone',
        'Email',
        'Category',
        'Repair Order',
        'Description',
        'Priority',
        'Status',
        'Assigned To',
        'Internal Notes',
        'Resolution',
        'Created At',
        'Source'
      ],
      ...filteredComplaints.map(complaint => [
        complaint.complaintNo,
        complaint.customer_name,
        complaint.phone,
        complaint.email,
        complaint.category,
        complaint.repair_order_no,
        complaint.description,
        complaint.priority || 'Medium',
        complaint.status || 'Open',
        complaint.assignedTo,
        complaint.internalNotes,
        complaint.resolution,
        complaint.createdAt,
        complaint.source
      ])
    ];

    downloadCSV(rows, 'mobilebuzz-complaints.csv');
  };

  const countLead = (value) =>
    leads.filter(
      lead => (lead.status || 'New') === value
    ).length;

  const countComplaint = (value) =>
    complaints.filter(
      complaint => (complaint.status || 'Open') === value
    ).length;

  const openComplaints = complaints.filter(
    complaint => complaint.status !== 'Resolved' &&
      complaint.status !== 'Rejected'
  ).length;

  const isComplaints = active === 'Complaints';

  const resetFilters = () => {
    setQuery('');
    setStatus('All');
  };

  return (
    <div className="crm-shell">

      {/* SIDEBAR */}
      <aside className="crm-sidebar">

        <Logo variant="dark" />

        <div className="crm-side-label">
          WORKSPACE
        </div>

        <button
          className={`crm-nav ${active === 'Overview' ? 'active' : ''}`}
          onClick={() => {
            setActive('Overview');
            resetFilters();
            refreshData();
          }}
        >
          <LayoutDashboard size={18} />
          Overview
        </button>

        <button
          className={`crm-nav ${active === 'Leads' ? 'active' : ''}`}
          onClick={() => {
            setActive('Leads');
            resetFilters();
            refreshData();
          }}
        >
          <Users size={18} />
          Leads
        </button>

        <button
          className={`crm-nav ${active === 'Repairs' ? 'active' : ''}`}
          onClick={() => {
            setActive('Repairs');
            resetFilters();
          }}
        >
          <Wrench size={18} />
          Repairs
        </button>

        {/* COMPLAINTS NAVIGATION */}
        <button
          className={`crm-nav ${isComplaints ? 'active' : ''}`}
          onClick={() => {
            setActive('Complaints');
            resetFilters();
            refreshData();
          }}
        >
          <AlertTriangle size={18} />
          Complaints

          {openComplaints > 0 && (
            <span className="complaint-nav-count">
              {openComplaints}
            </span>
          )}
        </button>

        <div className="crm-sidebar-bottom">
          <Link to="/">
            <ArrowLeft size={16} />
            Back to website
          </Link>

          <small>
            MobileBuzz CRM · Demo
          </small>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="crm-main">

        <header className="crm-topbar">

          <div>
            <span className="eyebrow">
              MOBILEBUZZ WORKSPACE
            </span>

            <h1>
              {active === 'Leads'
                ? 'Lead management'
                : active === 'Complaints'
                  ? 'Complaint management'
                  : active}
            </h1>
          </div>

          <button
            className="button button-primary"
            onClick={
              isComplaints
                ? exportComplaints
                : exportLeads
            }
          >
            <Download size={16} />
            Export CSV
          </button>

        </header>

        {/* COMPLAINT DASHBOARD */}
        {isComplaints && (
          <>
            <div className="crm-stats">

              <div>
                <span>Total complaints</span>
                <strong>{complaints.length}</strong>
                <small>All registered complaints</small>
              </div>

              <div>
                <span>Open</span>
                <strong>{countComplaint('Open')}</strong>
                <small>Awaiting review</small>
              </div>

              <div>
                <span>In progress</span>
                <strong>{countComplaint('In Progress')}</strong>
                <small>Being handled</small>
              </div>

              <div>
                <span>Resolved</span>
                <strong>{countComplaint('Resolved')}</strong>
                <small>Successfully resolved</small>
              </div>

            </div>

            {/* COMPLAINT TABLE */}
            <section className="crm-panel">

              <div className="crm-panel-head">
                <div>
                  <h2>Customer Complaints</h2>
                  <p>
                    Review, prioritize and manage customer complaints.
                  </p>
                </div>

                <span className="crm-total">
                  {filteredComplaints.length} records
                </span>
              </div>

              {/* COMPLAINT FILTERS */}
              <div className="crm-toolbar">

                <div className="crm-search">
                  <Search size={17} />

                  <input
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Search complaint, customer, phone..."
                  />
                </div>

                <div className="crm-filter">
                  <Filter size={16} />

                  <select
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                  >
                    <option value="All">All statuses</option>

                    {complaintStatuses.map(s => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {filteredComplaints.length > 0 ? (

                <div className="crm-table-wrap">

                  <table className="crm-table">

                    <thead>
                      <tr>
                        <th>Complaint ID</th>
                        <th>Customer</th>
                        <th>Category</th>
                        <th>Description</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Received</th>
                      </tr>
                    </thead>

                    <tbody>

                      {filteredComplaints.map(complaint => (

                        <tr key={complaint.id}>

                          <td>
                            <b>
                              {complaint.complaintNo || '—'}
                            </b>
                          </td>

                          <td>
                            <b>
                              {complaint.customer_name || '—'}
                            </b>

                            <small>
                              {complaint.phone || '—'}
                            </small>

                            {complaint.email && (
                              <small>{complaint.email}</small>
                            )}
                          </td>

                          <td>
                            {complaint.category || 'Other'}
                          </td>

                          <td className="issue-cell">
                            {complaint.description || '—'}
                          </td>

                          <td>
                            <select
                              className={`status-select priority-${(
                                complaint.priority || 'Medium'
                              ).toLowerCase()}`}
                              value={complaint.priority || 'Medium'}
                              onChange={e =>
                                updateComplaint(
                                  complaint.id,
                                  'priority',
                                  e.target.value
                                )
                              }
                            >
                              {priorities.map(p => (
                                <option key={p} value={p}>
                                  {p}
                                </option>
                              ))}
                            </select>
                          </td>

                          <td>
                            <select
                              className={`status-select complaint-status-${(
                                complaint.status || 'Open'
                              ).toLowerCase().replaceAll(' ', '-')}`}
                              value={complaint.status || 'Open'}
                              onChange={e =>
                                updateComplaint(
                                  complaint.id,
                                  'status',
                                  e.target.value
                                )
                              }
                            >
                              {complaintStatuses.map(s => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </td>

                          <td>
                            {formatDate(complaint.createdAt)}
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              ) : (

                <div className="crm-empty">
                  <FileWarning size={32} />

                  <h3>No complaints found</h3>

                  <p>
                    Customer complaints submitted through your
                    website will appear here.
                  </p>

                  <Link to="/">
                    Open website
                    <ArrowLeft size={14} />
                  </Link>
                </div>

              )}

            </section>

            <p className="crm-disclaimer">
              Complaint management · Browser storage demo.
            </p>

          </>
        )}

        {/* LEADS DASHBOARD */}
        {active === 'Leads' && (
          <>
            <div className="crm-stats">

              <div>
                <span>Total leads</span>
                <strong>{leads.length}</strong>
                <small>All captured enquiries</small>
              </div>

              <div>
                <span>New</span>
                <strong>{countLead('New')}</strong>
                <small>Need follow-up</small>
              </div>

              <div>
                <span>Booked</span>
                <strong>{countLead('Booked')}</strong>
                <small>Repair appointments</small>
              </div>

              <div>
                <span>Completed</span>
                <strong>{countLead('Completed')}</strong>
                <small>Closed successfully</small>
              </div>

            </div>

            <section className="crm-panel">

              <div className="crm-panel-head">
                <div>
                  <h2>Website enquiries</h2>
                  <p>
                    Leads captured from the MobileBuzz booking form.
                  </p>
                </div>

                <span className="crm-total">
                  {filteredLeads.length} records
                </span>
              </div>

              <div className="crm-toolbar">

                <div className="crm-search">
                  <Search size={17} />

                  <input
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Search name, phone, device..."
                  />
                </div>

                <div className="crm-filter">
                  <Filter size={16} />

                  <select
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                  >
                    <option value="All">All statuses</option>

                    {leadStatuses.map(s => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {filteredLeads.length > 0 ? (

                <div className="crm-table-wrap">

                  <table className="crm-table">

                    <thead>
                      <tr>
                        <th>Customer</th>
                        <th>Device</th>
                        <th>Issue</th>
                        <th>Source</th>
                        <th>Received</th>
                        <th>Status</th>
                        <th>Contact</th>
                      </tr>
                    </thead>

                    <tbody>

                      {filteredLeads.map(lead => (

                        <tr key={lead.id}>

                          <td>
                            <b>{lead.name}</b>
                            <small>{lead.phone}</small>
                          </td>

                          <td>
                            {lead.brand}
                            <small>{lead.model}</small>
                          </td>

                          <td className="issue-cell">
                            {lead.issue}
                          </td>

                          <td>
                            {lead.source || 'Website'}
                          </td>

                          <td>
                            {formatDate(lead.createdAt)}
                          </td>

                          <td>
                            <select
                              className={`status-select status-${(
                                lead.status || 'New'
                              ).toLowerCase()}`}
                              value={lead.status || 'New'}
                              onChange={e =>
                                updateLeadStatus(
                                  lead.id,
                                  e.target.value
                                )
                              }
                            >
                              {leadStatuses.map(s => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </td>

                          <td>
                            <a
                              className="crm-whatsapp"
                              href={`https://wa.me/91${String(
                                lead.phone || ''
                              ).replace(/\D/g, '').slice(-10)}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <MessageCircle size={16} />
                              Chat
                            </a>
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              ) : (

                <div className="crm-empty">
                  <Users size={30} />

                  <h3>No leads found</h3>

                  <p>
                    New website booking requests will appear here.
                  </p>

                  <Link to="/">
                    Open website
                    <ArrowLeft size={14} />
                  </Link>
                </div>

              )}

            </section>

            <p className="crm-disclaimer">
              Demo CRM: leads are stored in this browser only.
            </p>

          </>
        )}

        {/* OVERVIEW PLACEHOLDER */}
        {active === 'Overview' && (
          <section className="crm-panel">
            <div className="crm-panel-head">
              <div>
                <h2>Business overview</h2>
                <p>MobileBuzz CRM activity summary.</p>
              </div>
            </div>

            <div className="crm-stats">
              <div>
                <span>Total leads</span>
                <strong>{leads.length}</strong>
              </div>

              <div>
                <span>Total complaints</span>
                <strong>{complaints.length}</strong>
              </div>

              <div>
                <span>Open complaints</span>
                <strong>{openComplaints}</strong>
              </div>

              <div>
                <span>Resolved complaints</span>
                <strong>{countComplaint('Resolved')}</strong>
              </div>
            </div>
          </section>
        )}

        {/* REPAIRS PLACEHOLDER */}
        {active === 'Repairs' && (
          <section className="crm-panel">
            <div className="crm-empty">
              <Wrench size={32} />
              <h3>Repair management</h3>
              <p>
                Repair order management will be integrated here.
              </p>
            </div>
          </section>
        )}

      </main>
    </div>
  );
}
