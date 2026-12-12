import { useCallback, useEffect, useState, type FormEvent } from 'react'
import {
  CheckCircle2,
  Clock,
  Download,
  Eye,
  GraduationCap,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Users
} from 'lucide-react'
import Modal from '../components/Modal'
import { formatUGX } from '../data/fees'

type ApplicationStatus = 'Pending' | 'Reviewed' | 'Admitted' | 'Contacted' | 'Rejected'
type ContactStatus = 'Unread' | 'Read' | 'Replied'

interface AdminApplication {
  id: number
  reference_number: string
  student_name: string
  date_of_birth: string
  gender: string
  level: string
  combination: string
  parent_name: string
  relationship: string
  phone: string
  email: string
  district: string
  previous_school: string
  boarding: string
  notes: string
  registration_fee_ugx: number
  estimated_term_fee_ugx: number
  status: ApplicationStatus
  admin_notes: string | null
  created_at: string
}

interface AdminContact {
  id: number
  reference_number: string
  name: string
  email: string
  phone: string
  subject: string
  message: string
  status: ContactStatus
  created_at: string
}

interface DashboardStats {
  totalApplications: number
  pendingApplications: number
  admittedApplications: number
  unreadContacts: number
  totalContacts: number
}

const APP_STATUSES: ApplicationStatus[] = ['Pending', 'Reviewed', 'Admitted', 'Contacted', 'Rejected']
const CONTACT_STATUSES: ContactStatus[] = ['Unread', 'Read', 'Replied']

const appBadgeStyle: Record<ApplicationStatus, string> = {
  Pending: 'bg-amber-100 text-amber-800',
  Reviewed: 'bg-blue-100 text-royal',
  Admitted: 'bg-emerald-100 text-growth',
  Contacted: 'bg-purple-100 text-purple-800',
  Rejected: 'bg-red-100 text-red-700'
}

const contactBadgeStyle: Record<ContactStatus, string> = {
  Unread: 'bg-amber-100 text-amber-800',
  Read: 'bg-slate-100 text-slate-600',
  Replied: 'bg-emerald-100 text-growth'
}

export default function Admin() {
  const [checkingAuth, setCheckingAuth] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)

  const [tab, setTab] = useState<'applications' | 'contacts'>('applications')
  const [stats, setStats] = useState<DashboardStats>({
    totalApplications: 0,
    pendingApplications: 0,
    admittedApplications: 0,
    unreadContacts: 0,
    totalContacts: 0
  })

  const [applications, setApplications] = useState<AdminApplication[]>([])
  const [contacts, setContacts] = useState<AdminContact[]>([])
  const [loadingData, setLoadingData] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)

  // Filters
  const [appSearch, setAppSearch] = useState('')
  const [appStatus, setAppStatus] = useState('All')
  const [appLevel, setAppLevel] = useState('All')
  const [contactSearch, setContactSearch] = useState('')
  const [contactStatus, setContactStatus] = useState('All')

  // Detail modals
  const [selectedApp, setSelectedApp] = useState<AdminApplication | null>(null)
  const [editStatus, setEditStatus] = useState<ApplicationStatus>('Pending')
  const [editNotes, setEditNotes] = useState('')
  const [savingApp, setSavingApp] = useState(false)

  const [selectedContact, setSelectedContact] = useState<AdminContact | null>(null)

  const fetchApplications = useCallback(async () => {
    const params = new URLSearchParams()
    if (appStatus !== 'All') params.set('status', appStatus)
    if (appLevel !== 'All') params.set('level', appLevel)
    if (appSearch.trim()) params.set('search', appSearch.trim())

    const res = await fetch(`/api/admin/applications?${params.toString()}`, { credentials: 'include' })
    if (res.status === 401) {
      setAuthenticated(false)
      return
    }
    const json = await res.json()
    if (res.ok && json.success) {
      setApplications(json.applications || [])
      if (json.stats) setStats(json.stats)
    }
  }, [appStatus, appLevel, appSearch])

  const fetchContacts = useCallback(async () => {
    const params = new URLSearchParams()
    if (contactStatus !== 'All') params.set('status', contactStatus)
    if (contactSearch.trim()) params.set('search', contactSearch.trim())

    const res = await fetch(`/api/admin/contacts?${params.toString()}`, { credentials: 'include' })
    if (res.status === 401) {
      setAuthenticated(false)
      return
    }
    const json = await res.json()
    if (res.ok && json.success) {
      setContacts(json.contacts || [])
      if (json.stats) setStats(json.stats)
    }
  }, [contactStatus, contactSearch])

  const refreshAll = useCallback(async () => {
    setLoadingData(true)
    setActionError(null)
    try {
      await Promise.all([fetchApplications(), fetchContacts()])
    } catch {
      setActionError('Unable to reach backend server. Ensure the Express server is running on port 4000.')
    } finally {
      setLoadingData(false)
    }
  }, [fetchApplications, fetchContacts])

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch('/api/admin/me', { credentials: 'include' })
        if (res.ok) {
          const json = await res.json()
          setAuthenticated(true)
          if (json.stats) setStats(json.stats)
        }
      } catch {
        // Server not reachable yet
      } finally {
        setCheckingAuth(false)
      }
    })()
  }, [])

  useEffect(() => {
    if (authenticated) {
      void refreshAll()
    }
  }, [authenticated, refreshAll])

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setLoginLoading(true)
    setLoginError(null)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ password })
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || !json.success) {
        setLoginError(json.message || 'Invalid password.')
        return
      }
      setPassword('')
      setAuthenticated(true)
    } catch {
      setLoginError('Cannot connect to backend API. Start the backend server first.')
    } finally {
      setLoginLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' }).catch(() => {})
    setAuthenticated(false)
    setApplications([])
    setContacts([])
  }

  const quickUpdateAppStatus = async (id: number, status: ApplicationStatus) => {
    setActionError(null)
    try {
      const res = await fetch(`/api/admin/applications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status })
      })
      const json = await res.json()
      if (!res.ok || !json.success) {
        setActionError(json.message || 'Failed to update status.')
        return
      }
      setApplications(prev => prev.map(a => (a.id === id ? json.application : a)))
      if (selectedApp?.id === id) {
        setSelectedApp(json.application)
        setEditStatus(json.application.status)
      }
      if (json.stats) setStats(json.stats)
    } catch {
      setActionError('Failed to update application status.')
    }
  }

  const saveSelectedApplication = async () => {
    if (!selectedApp) return
    setSavingApp(true)
    setActionError(null)
    try {
      const res = await fetch(`/api/admin/applications/${selectedApp.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: editStatus, admin_notes: editNotes })
      })
      const json = await res.json()
      if (!res.ok || !json.success) {
        setActionError(json.message || 'Failed to save changes.')
        return
      }
      setApplications(prev => prev.map(a => (a.id === selectedApp.id ? json.application : a)))
      setSelectedApp(json.application)
      if (json.stats) setStats(json.stats)
    } catch {
      setActionError('Failed to save changes.')
    } finally {
      setSavingApp(false)
    }
  }

  const updateContactStatus = async (id: number, status: ContactStatus) => {
    setActionError(null)
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status })
      })
      const json = await res.json()
      if (!res.ok || !json.success) {
        setActionError(json.message || 'Failed to update contact status.')
        return
      }
      setContacts(prev => prev.map(c => (c.id === id ? json.contact : c)))
      if (selectedContact?.id === id) setSelectedContact(json.contact)
      if (json.stats) setStats(json.stats)
    } catch {
      setActionError('Failed to update contact status.')
    }
  }

  const openAppDetail = (app: AdminApplication) => {
    setSelectedApp(app)
    setEditStatus(app.status)
    setEditNotes(app.admin_notes || '')
  }

  const openContactDetail = (c: AdminContact) => {
    setSelectedContact(c)
    if (c.status === 'Unread') {
      void updateContactStatus(c.id, 'Read')
    }
  }

  const exportCsvUrl = () => {
    const params = new URLSearchParams()
    if (tab === 'applications') {
      if (appStatus !== 'All') params.set('status', appStatus)
      if (appLevel !== 'All') params.set('level', appLevel)
      if (appSearch.trim()) params.set('search', appSearch.trim())
      return `/api/admin/export/applications.csv?${params.toString()}`
    }
    if (contactStatus !== 'All') params.set('status', contactStatus)
    if (contactSearch.trim()) params.set('search', contactSearch.trim())
    return `/api/admin/export/contacts.csv?${params.toString()}`
  }

  if (checkingAuth) {
    return (
      <section className="grid min-h-[65vh] place-items-center bg-slate-50 px-4">
        <div className="flex items-center gap-3 text-sm font-semibold text-navy">
          <Loader2 className="h-5 w-5 animate-spin text-royal" /> Checking administrator session...
        </div>
      </section>
    )
  }

  if (!authenticated) {
    return (
      <section className="grid min-h-[72vh] place-items-center bg-slate-50 px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 shadow-premium">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-2xl bg-white p-0.5 shadow-sm ring-1 ring-slate-200">
              <img src="/images/logo.jpg" alt="Victory Secondary School Kassanda logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-royal">School Administration</p>
              <h1 className="text-xl font-extrabold text-navy">Admin Portal Login</h1>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-500">
            Enter the administrator password to manage 2027 admission applications and parent enquiries.
          </p>
          <form onSubmit={handleLogin} className="mt-6 grid gap-4">
            {loginError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700" role="alert">
                {loginError}
              </div>
            )}
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Admin Password</span>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoFocus
                placeholder="Enter administrator password"
                className="input"
              />
            </label>
            <button type="submit" disabled={loginLoading} className="btn-primary w-full disabled:opacity-60">
              {loginLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
              {loginLoading ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="bg-navy py-10 text-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              <ShieldCheck className="h-4 w-4" /> Victory Secondary School Kassanda
            </p>
            <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">School Admissions & Enquiries Dashboard</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void refreshAll()}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? 'animate-spin' : ''}`} /> Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-xs font-bold text-navy transition hover:bg-gold-light"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-10">
        <div className="container-page">
          {actionError && (
            <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-3.5 text-sm font-semibold text-red-700" role="alert">
              {actionError}
            </div>
          )}

          {/* Summary Stat Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Total 2027 Applications', value: stats.totalApplications, icon: Users, accent: 'bg-royal/10 text-royal' },
              { label: 'Pending Review', value: stats.pendingApplications, icon: Clock, accent: 'bg-amber-100 text-amber-800' },
              { label: 'Admitted', value: stats.admittedApplications, icon: GraduationCap, accent: 'bg-emerald-100 text-growth' },
              { label: 'Unread Inquiries', value: stats.unreadContacts, icon: MessageSquare, accent: 'bg-gold/25 text-gold-dark' }
            ].map(card => (
              <div key={card.label} className="card flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{card.label}</p>
                  <p className="mt-2 font-display text-3xl font-extrabold text-navy">{card.value}</p>
                </div>
                <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${card.accent}`}>
                  <card.icon className="h-6 w-6" />
                </div>
              </div>
            ))}
          </div>

          {/* Main Tabs & Controls */}
          <div className="mt-8 rounded-3xl border border-slate-100 bg-white p-5 shadow-card sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex rounded-full border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setTab('applications')}
                  className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                    tab === 'applications' ? 'bg-royal text-white shadow-sm' : 'text-slate-600 hover:text-navy'
                  }`}
                >
                  2027 Admissions ({stats.totalApplications})
                </button>
                <button
                  type="button"
                  onClick={() => setTab('contacts')}
                  className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                    tab === 'contacts' ? 'bg-royal text-white shadow-sm' : 'text-slate-600 hover:text-navy'
                  }`}
                >
                  Contact Messages ({stats.totalContacts})
                </button>
              </div>
              <a href={exportCsvUrl()} className="btn-ghost !px-4 !py-2 text-xs">
                <Download className="h-4 w-4" /> Export CSV
              </a>
            </div>

            {tab === 'applications' ? (
              <>
                <div className="mt-5 grid gap-3 md:grid-cols-[1fr_auto_auto]">
                  <label className="relative block">
                    <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      value={appSearch}
                      onChange={e => setAppSearch(e.target.value)}
                      placeholder="Search by student, parent, reference (VSS-2027-...), phone..."
                      className="input !pl-11"
                    />
                  </label>
                  <select value={appLevel} onChange={e => setAppLevel(e.target.value)} className="input md:w-40" aria-label="Filter by level">
                    <option value="All">All Levels</option>
                    <option value="O-Level">O-Level</option>
                    <option value="A-Level">A-Level</option>
                  </select>
                  <select value={appStatus} onChange={e => setAppStatus(e.target.value)} className="input md:w-44" aria-label="Filter by status">
                    <option value="All">All Statuses</option>
                    {APP_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                {applications.length === 0 ? (
                  <div className="mt-8 rounded-2xl border border-dashed border-slate-200 p-12 text-center text-sm text-slate-500">
                    No admission applications match the current filters.
                  </div>
                ) : (
                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          <th className="pb-3 pr-4">Reference</th>
                          <th className="pb-3 pr-4">Student</th>
                          <th className="pb-3 pr-4">Level & Pathway</th>
                          <th className="pb-3 pr-4">Parent / Phone</th>
                          <th className="pb-3 pr-4">Status</th>
                          <th className="pb-3 text-right">Details</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {applications.map(a => (
                          <tr key={a.id} className="hover:bg-slate-50/70">
                            <td className="py-3.5 pr-4 font-display text-xs font-extrabold text-royal">{a.reference_number}</td>
                            <td className="py-3.5 pr-4">
                              <p className="font-bold text-navy">{a.student_name}</p>
                              <p className="text-xs text-slate-400">{a.district} · {a.previous_school}</p>
                            </td>
                            <td className="py-3.5 pr-4">
                              <p className="font-semibold text-navy">{a.level} · {a.boarding}</p>
                              {a.combination && <p className="text-xs font-semibold text-gold-dark">Comb: {a.combination}</p>}
                            </td>
                            <td className="py-3.5 pr-4">
                              <p className="font-medium text-navy">{a.parent_name}</p>
                              <p className="text-xs text-slate-500">{a.phone}</p>
                            </td>
                            <td className="py-3.5 pr-4">
                              <select
                                value={a.status}
                                onChange={e => void quickUpdateAppStatus(a.id, e.target.value as ApplicationStatus)}
                                className={`rounded-full px-3 py-1 text-xs font-bold outline-none ${appBadgeStyle[a.status]}`}
                                aria-label={`Update status for ${a.student_name}`}
                              >
                                {APP_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                              </select>
                            </td>
                            <td className="py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => openAppDetail(a)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-navy transition hover:bg-royal hover:text-white"
                              >
                                <Eye className="h-3.5 w-3.5" /> View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="mt-5 grid gap-3 md:grid-cols-[1fr_auto]">
                  <label className="relative block">
                    <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      value={contactSearch}
                      onChange={e => setContactSearch(e.target.value)}
                      placeholder="Search by sender name, email, phone, subject or message..."
                      className="input !pl-11"
                    />
                  </label>
                  <select value={contactStatus} onChange={e => setContactStatus(e.target.value)} className="input md:w-44" aria-label="Filter messages by status">
                    <option value="All">All Statuses</option>
                    {CONTACT_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                {contacts.length === 0 ? (
                  <div className="mt-8 rounded-2xl border border-dashed border-slate-200 p-12 text-center text-sm text-slate-500">
                    No contact messages match the current filters.
                  </div>
                ) : (
                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          <th className="pb-3 pr-4">Reference</th>
                          <th className="pb-3 pr-4">Sender</th>
                          <th className="pb-3 pr-4">Subject</th>
                          <th className="pb-3 pr-4">Received</th>
                          <th className="pb-3 pr-4">Status</th>
                          <th className="pb-3 text-right">Details</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {contacts.map(c => (
                          <tr key={c.id} className="hover:bg-slate-50/70">
                            <td className="py-3.5 pr-4 font-display text-xs font-extrabold text-royal">{c.reference_number}</td>
                            <td className="py-3.5 pr-4">
                              <p className="font-bold text-navy">{c.name}</p>
                              <p className="text-xs text-slate-500">{c.phone} · {c.email}</p>
                            </td>
                            <td className="py-3.5 pr-4">
                              <p className="max-w-xs truncate font-semibold text-navy">{c.subject}</p>
                              <p className="max-w-xs truncate text-xs text-slate-400">{c.message}</p>
                            </td>
                            <td className="py-3.5 pr-4 text-xs text-slate-500">
                              {new Date(c.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </td>
                            <td className="py-3.5 pr-4">
                              <select
                                value={c.status}
                                onChange={e => void updateContactStatus(c.id, e.target.value as ContactStatus)}
                                className={`rounded-full px-3 py-1 text-xs font-bold outline-none ${contactBadgeStyle[c.status]}`}
                                aria-label={`Update status for message from ${c.name}`}
                              >
                                {CONTACT_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                              </select>
                            </td>
                            <td className="py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => openContactDetail(c)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-navy transition hover:bg-royal hover:text-white"
                              >
                                <Eye className="h-3.5 w-3.5" /> Read
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* Application Detail Modal */}
      <Modal
        open={!!selectedApp}
        onClose={() => setSelectedApp(null)}
        title={selectedApp ? `Application ${selectedApp.reference_number}` : 'Application details'}
      >
        {selectedApp && (
          <div className="grid gap-4 text-sm">
            <div className="grid gap-2 rounded-2xl bg-slate-50 p-4 text-xs sm:grid-cols-2">
              <div><span className="font-bold text-slate-400 uppercase">Student:</span> <p className="mt-0.5 text-sm font-bold text-navy">{selectedApp.student_name}</p></div>
              <div><span className="font-bold text-slate-400 uppercase">DOB / Gender:</span> <p className="mt-0.5 font-semibold text-navy">{selectedApp.date_of_birth} · {selectedApp.gender}</p></div>
              <div><span className="font-bold text-slate-400 uppercase">Programme:</span> <p className="mt-0.5 font-semibold text-navy">{selectedApp.level} · {selectedApp.boarding}{selectedApp.combination ? ` (${selectedApp.combination})` : ''}</p></div>
              <div><span className="font-bold text-slate-400 uppercase">Fees:</span> <p className="mt-0.5 font-semibold text-royal">{formatUGX(selectedApp.estimated_term_fee_ugx)} + {formatUGX(selectedApp.registration_fee_ugx)} Reg</p></div>
              <div><span className="font-bold text-slate-400 uppercase">Parent / Guardian:</span> <p className="mt-0.5 font-semibold text-navy">{selectedApp.parent_name} ({selectedApp.relationship})</p></div>
              <div><span className="font-bold text-slate-400 uppercase">Contact:</span> <p className="mt-0.5 font-semibold text-navy">{selectedApp.phone}{selectedApp.email ? ` · ${selectedApp.email}` : ''}</p></div>
              <div><span className="font-bold text-slate-400 uppercase">District:</span> <p className="mt-0.5 font-semibold text-navy">{selectedApp.district}</p></div>
              <div><span className="font-bold text-slate-400 uppercase">Previous School:</span> <p className="mt-0.5 font-semibold text-navy">{selectedApp.previous_school}</p></div>
            </div>

            {selectedApp.notes && (
              <div className="rounded-xl border border-slate-100 bg-white p-3.5 text-xs text-slate-600">
                <p className="font-bold uppercase tracking-wider text-slate-400">Applicant Notes</p>
                <p className="mt-1 whitespace-pre-wrap leading-5">{selectedApp.notes}</p>
              </div>
            )}

            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Application Status</span>
              <select value={editStatus} onChange={e => setEditStatus(e.target.value as ApplicationStatus)} className="input">
                {APP_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Admin Notes</span>
              <textarea
                rows={3}
                value={editNotes}
                onChange={e => setEditNotes(e.target.value)}
                placeholder="Add interview date, bursar notes or follow-up remarks..."
                className="input resize-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <a href={`tel:${selectedApp.phone}`} className="btn-ghost !px-4 !py-2 text-xs">
                <Phone className="h-3.5 w-3.5" /> Call Parent
              </a>
              <button type="button" onClick={() => void saveSelectedApplication()} disabled={savingApp} className="btn-primary !px-5 !py-2.5 text-xs disabled:opacity-60">
                {savingApp ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                {savingApp ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Contact Detail Modal */}
      <Modal
        open={!!selectedContact}
        onClose={() => setSelectedContact(null)}
        title={selectedContact ? `Enquiry ${selectedContact.reference_number}` : 'Enquiry details'}
      >
        {selectedContact && (
          <div className="grid gap-4 text-sm">
            <div className="grid gap-2 rounded-2xl bg-slate-50 p-4 text-xs sm:grid-cols-2">
              <div><span className="font-bold uppercase text-slate-400">From:</span> <p className="mt-0.5 text-sm font-bold text-navy">{selectedContact.name}</p></div>
              <div><span className="font-bold uppercase text-slate-400">Phone:</span> <p className="mt-0.5 font-semibold text-navy">{selectedContact.phone}</p></div>
              <div className="sm:col-span-2"><span className="font-bold uppercase text-slate-400">Email:</span> <p className="mt-0.5 font-semibold text-navy">{selectedContact.email}</p></div>
              <div className="sm:col-span-2"><span className="font-bold uppercase text-slate-400">Subject:</span> <p className="mt-0.5 font-bold text-navy">{selectedContact.subject}</p></div>
            </div>
            <div className="rounded-xl border border-slate-100 bg-white p-4 text-sm leading-6 text-slate-700 whitespace-pre-wrap">
              {selectedContact.message}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap gap-2">
                <a href={`tel:${selectedContact.phone}`} className="btn-ghost !px-4 !py-2 text-xs"><Phone className="h-3.5 w-3.5" /> Call</a>
                <a href={`mailto:${selectedContact.email}?subject=Re:%20${encodeURIComponent(selectedContact.subject)}`} className="btn-ghost !px-4 !py-2 text-xs"><Mail className="h-3.5 w-3.5" /> Reply Email</a>
              </div>
              <button
                type="button"
                onClick={() => void updateContactStatus(selectedContact.id, 'Replied')}
                className="btn-primary !px-4 !py-2 text-xs"
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> Mark Replied
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
