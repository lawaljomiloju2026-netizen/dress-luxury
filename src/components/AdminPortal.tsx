import React, { useState, useEffect } from 'react';
import { Enquiry, BusinessConfig, EnquiryStatus } from '../types.ts';
import {
  Lock,
  Unlock,
  Shield,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  Archive,
  Download,
  Trash2,
  Phone,
  Mail,
  MessageSquare,
  ExternalLink,
  Save,
  HelpCircle,
  CheckSquare,
  X,
  Settings,
  ListFilter,
  Sparkles,
} from 'lucide-react';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BusinessConfig;
  onConfigUpdated: (newConfig: BusinessConfig) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  isOpen,
  onClose,
  config,
  onConfigUpdated,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'enquiries' | 'settings' | 'checklist'>('enquiries');

  // Enquiries state
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [staffNotesEdit, setStaffNotesEdit] = useState('');
  const [statusUpdating, setStatusUpdating] = useState(false);

  // Settings state
  const [formConfig, setFormConfig] = useState<BusinessConfig>(config);
  const [savingConfig, setSavingConfig] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync config when prop updates
  useEffect(() => {
    setFormConfig(config);
  }, [config]);

  // Try auto-login if stored in sessionStorage
  useEffect(() => {
    const savedToken = sessionStorage.getItem('mtc_admin_token');
    if (savedToken) {
      setToken(savedToken);
      setIsAuthenticated(true);
      fetchEnquiries(savedToken);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      setToken(data.token);
      setIsAuthenticated(true);
      sessionStorage.setItem('mtc_admin_token', data.token);
      setPassword('');
      fetchEnquiries(data.token);
    } catch (err: any) {
      setAuthError(err.message || 'Incorrect password.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('mtc_admin_token');
    setToken(null);
    setIsAuthenticated(false);
    setSelectedEnquiry(null);
  };

  const fetchEnquiries = async (authToken: string) => {
    setLoadingEnquiries(true);
    try {
      const res = await fetch('/api/admin/enquiries', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const data = await res.json();
      if (res.ok && data.enquiries) {
        setEnquiries(data.enquiries);
      }
    } catch (err) {
      console.error('Failed to fetch enquiries:', err);
    } finally {
      setLoadingEnquiries(false);
    }
  };

  const updateEnquiryStatus = async (id: string, newStatus: EnquiryStatus, notes?: string) => {
    if (!token) return;
    setStatusUpdating(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: newStatus,
          staffNotes: notes !== undefined ? notes : staffNotesEdit,
        }),
      });

      const data = await res.json();
      if (res.ok && data.enquiry) {
        setEnquiries((prev) => prev.map((e) => (e.id === id ? data.enquiry : e)));
        if (selectedEnquiry?.id === id) {
          setSelectedEnquiry(data.enquiry);
        }
      }
    } catch (err) {
      console.error('Error updating status:', err);
    } finally {
      setStatusUpdating(false);
    }
  };

  const deleteEnquiry = async (id: string) => {
    if (!token || !window.confirm('Are you sure you want to delete this enquiry? This action cannot be undone.')) return;
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setEnquiries((prev) => prev.filter((e) => e.id !== id));
        if (selectedEnquiry?.id === id) {
          setSelectedEnquiry(null);
        }
      }
    } catch (err) {
      console.error('Error deleting enquiry:', err);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSavingConfig(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/config', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formConfig),
      });

      const data = await res.json();
      if (res.ok && data.config) {
        onConfigUpdated(data.config);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (err) {
      console.error('Failed to save config:', err);
    } finally {
      setSavingConfig(false);
    }
  };

  const handleExportCSV = () => {
    if (!token) return;
    window.location.href = `/api/admin/export?token=${token}`;
  };

  if (!isOpen) return null;

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesStatus = statusFilter === 'all' || e.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      e.fullName.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.phone.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q) ||
      e.id.toLowerCase().includes(q) ||
      e.subject.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: EnquiryStatus) => {
    switch (status) {
      case 'new':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/40">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /> NEW
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/40">
            <Clock className="w-2.5 h-2.5" /> IN PROGRESS
          </span>
        );
      case 'responded':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
            <CheckCircle2 className="w-2.5 h-2.5" /> RESPONDED
          </span>
        );
      case 'archived':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-stone-700/40 text-stone-400 border border-stone-600">
            <Archive className="w-2.5 h-2.5" /> ARCHIVED
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#101116] border border-stone-700/90 rounded-2xl w-full max-w-6xl h-[92vh] flex flex-col shadow-2xl overflow-hidden relative">
        {/* Top Header */}
        <div className="bg-[#0b0c10] border-b border-stone-800 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-stone-900 border border-[#c5a059]/40 flex items-center justify-center text-[#d4af37]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>Owner Administration Portal</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#c5a059]/20 text-[#d4af37] font-mono">
                  MTC v1.0
                </span>
              </h3>
              <p className="text-xs text-stone-400">
                {config.businessName} • Enquiry & Business Settings Hub
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="text-xs text-stone-400 hover:text-white px-3 py-1.5 rounded bg-stone-900 border border-stone-800"
              >
                Sign Out
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-stone-900 text-stone-400 hover:text-white flex items-center justify-center"
              aria-label="Close Admin Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        {!isAuthenticated ? (
          /* Login View */
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-[#161720] p-8 rounded-2xl border border-stone-800 text-center shadow-xl">
              <div className="w-14 h-14 rounded-full bg-stone-900 border border-[#c5a059]/40 flex items-center justify-center text-[#d4af37] mx-auto mb-4">
                <Lock className="w-7 h-7" />
              </div>
              <h4 className="font-serif-luxury text-2xl font-bold text-white mb-2">
                Business Owner Access
              </h4>
              <p className="text-stone-400 text-xs mb-6 leading-relaxed">
                Enter your administrative password to access incoming customer enquiries, adjust contact numbers, and export records.
              </p>

              {authError && (
                <div className="p-3 mb-4 rounded bg-red-950/60 border border-red-500/50 text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <input
                    type="password"
                    placeholder="Enter owner password..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a059]"
                    autoFocus
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-gold-gradient text-stone-950 font-bold uppercase tracking-wider text-xs shadow-md hover:brightness-110 active:scale-95 transition-all"
                >
                  Authenticate & View Enquiries
                </button>
              </form>

              <div className="mt-6 pt-4 border-t border-stone-800 text-left">
                <p className="text-[11px] text-stone-400">
                  <strong className="text-[#d4af37]">Default Setup Passcode:</strong>{' '}
                  <code className="bg-stone-900 px-1.5 py-0.5 rounded text-white font-mono">melvin2025</code>
                </p>
                <p className="text-[10px] text-stone-400 mt-1">
                  You can customize this passcode via the <code className="text-stone-300">ADMIN_PASSWORD</code> environment variable in production.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Tabs */}
            <div className="bg-[#0e0f14] border-b border-stone-800 px-6 flex items-center justify-between shrink-0">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('enquiries')}
                  className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors flex items-center gap-2 ${
                    activeTab === 'enquiries'
                      ? 'border-[#c5a059] text-white'
                      : 'border-transparent text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <ListFilter className="w-4 h-4 text-[#c5a059]" />
                  <span>Enquiries ({enquiries.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors flex items-center gap-2 ${
                    activeTab === 'settings'
                      ? 'border-[#c5a059] text-white'
                      : 'border-transparent text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <Settings className="w-4 h-4 text-[#c5a059]" />
                  <span>Business & Contact Settings</span>
                </button>
                <button
                  onClick={() => setActiveTab('checklist')}
                  className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors flex items-center gap-2 ${
                    activeTab === 'checklist'
                      ? 'border-[#c5a059] text-white'
                      : 'border-transparent text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <CheckSquare className="w-4 h-4 text-[#c5a059]" />
                  <span>Deployment & Launch Guide</span>
                </button>
              </div>

              {activeTab === 'enquiries' && (
                <button
                  onClick={handleExportCSV}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded bg-stone-900 border border-stone-700 text-stone-200 hover:text-white hover:border-[#c5a059] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Export CSV</span>
                </button>
              )}
            </div>

            {/* Tab 1: Enquiries */}
            {activeTab === 'enquiries' && (
              <div className="flex-1 flex overflow-hidden">
                {/* Enquiries List Column */}
                <div className={`w-full ${selectedEnquiry ? 'hidden md:block md:w-1/2 lg:w-5/12' : 'w-full'} border-r border-stone-800 flex flex-col h-full bg-[#101117]`}>
                  {/* Search and Status Filters */}
                  <div className="p-4 border-b border-stone-800 space-y-3 shrink-0">
                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                      <input
                        type="text"
                        placeholder="Search by name, email, phone, category..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-800 rounded-md pl-9 pr-3 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#c5a059]"
                      />
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
                      {['all', 'new', 'in_progress', 'responded', 'archived'].map((st) => (
                        <button
                          key={st}
                          onClick={() => setStatusFilter(st)}
                          className={`px-2.5 py-1 rounded text-[11px] font-medium uppercase tracking-wider whitespace-nowrap ${
                            statusFilter === st
                              ? 'bg-[#c5a059] text-stone-950 font-bold'
                              : 'bg-stone-900 text-stone-400 hover:text-white'
                          }`}
                        >
                          {st.replace('_', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Scrollable list */}
                  <div className="flex-1 overflow-y-auto divide-y divide-stone-800/60">
                    {loadingEnquiries ? (
                      <div className="p-8 text-center text-xs text-stone-500">
                        Loading enquiries...
                      </div>
                    ) : filteredEnquiries.length === 0 ? (
                      <div className="p-8 text-center text-xs text-stone-500">
                        No enquiries match the current filter.
                      </div>
                    ) : (
                      filteredEnquiries.map((enquiry) => (
                        <div
                          key={enquiry.id}
                          onClick={() => {
                            setSelectedEnquiry(enquiry);
                            setStaffNotesEdit(enquiry.staffNotes || '');
                          }}
                          className={`p-4 cursor-pointer transition-colors hover:bg-stone-900/60 ${
                            selectedEnquiry?.id === enquiry.id ? 'bg-stone-900 border-l-4 border-[#c5a059]' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-mono text-[11px] font-bold text-[#d4af37]">
                              {enquiry.id}
                            </span>
                            {getStatusBadge(enquiry.status)}
                          </div>

                          <h4 className="text-sm font-semibold text-white truncate">
                            {enquiry.fullName}
                          </h4>

                          <p className="text-xs text-stone-400 truncate mb-1">
                            {enquiry.category} • <span className="text-stone-300">{enquiry.enquiryType}</span>
                          </p>

                          <p className="text-xs text-stone-300 line-clamp-2 italic mb-2">
                            "{enquiry.subject}"
                          </p>

                          <div className="flex items-center justify-between text-[10px] text-stone-400">
                            <span>via {enquiry.preferredContact}</span>
                            <span>{new Date(enquiry.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Selected Enquiry Details Column */}
                <div className={`flex-1 flex flex-col h-full bg-[#12131a] ${!selectedEnquiry ? 'hidden md:flex' : 'flex'}`}>
                  {selectedEnquiry ? (
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                      {/* Detail Header */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-800">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <button
                              onClick={() => setSelectedEnquiry(null)}
                              className="md:hidden text-xs text-stone-400 hover:text-white mr-1"
                            >
                              ← Back
                            </button>
                            <span className="font-mono text-sm font-bold text-[#d4af37]">
                              {selectedEnquiry.id}
                            </span>
                            {getStatusBadge(selectedEnquiry.status)}
                          </div>
                          <h3 className="text-xl font-bold text-white">
                            {selectedEnquiry.fullName}
                          </h3>
                          <span className="text-xs text-stone-400">
                            Submitted on {new Date(selectedEnquiry.createdAt).toLocaleString()}
                          </span>
                        </div>

                        {/* Status Change Buttons */}
                        <div className="flex items-center gap-2">
                          <select
                            value={selectedEnquiry.status}
                            onChange={(e) => updateEnquiryStatus(selectedEnquiry.id, e.target.value as EnquiryStatus)}
                            className="bg-stone-900 border border-stone-700 text-xs text-white rounded-md px-3 py-1.5 focus:outline-none focus:border-[#c5a059]"
                            disabled={statusUpdating}
                          >
                            <option value="new">Mark New</option>
                            <option value="in_progress">Mark In Progress</option>
                            <option value="responded">Mark Responded</option>
                            <option value="archived">Mark Archived</option>
                          </select>

                          <button
                            onClick={() => deleteEnquiry(selectedEnquiry.id)}
                            className="p-1.5 rounded bg-stone-900 border border-red-900/60 text-red-400 hover:bg-red-950 transition-colors"
                            title="Delete Enquiry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Direct Reply Actions Bar */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {/* WhatsApp Reply */}
                        <a
                          href={`https://wa.me/${selectedEnquiry.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                            `Hello ${selectedEnquiry.fullName}, thank you for contacting Melvin Textiles and Clothing Enterprises regarding your enquiry on ${selectedEnquiry.category} (Ref: ${selectedEnquiry.id}). We are pleased to assist you!`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/40 hover:bg-emerald-900/50 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                        >
                          <MessageSquare className="w-4 h-4 text-emerald-400" />
                          <span>Reply on WhatsApp</span>
                        </a>

                        {/* Email Reply */}
                        <a
                          href={`mailto:${selectedEnquiry.email}?subject=${encodeURIComponent(
                            `Melvin Textiles Enquiry Response: ${selectedEnquiry.subject} (${selectedEnquiry.id})`
                          )}`}
                          className="p-3 rounded-lg bg-stone-900 border border-stone-700 hover:border-[#c5a059] text-stone-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                        >
                          <Mail className="w-4 h-4 text-[#c5a059]" />
                          <span>Reply via Email</span>
                        </a>

                        {/* Phone Call */}
                        <a
                          href={`tel:${selectedEnquiry.phone.replace(/[^0-9+]/g, '')}`}
                          className="p-3 rounded-lg bg-stone-900 border border-stone-700 hover:border-blue-500 text-stone-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                        >
                          <Phone className="w-4 h-4 text-blue-400" />
                          <span>Call Customer</span>
                        </a>
                      </div>

                      {/* Customer Info Card */}
                      <div className="bg-stone-900/80 rounded-xl p-5 border border-stone-800 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                          Customer & Order Specs
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                          <div>
                            <span className="text-stone-400 block">Email:</span>
                            <span className="text-white font-medium">{selectedEnquiry.email}</span>
                          </div>
                          <div>
                            <span className="text-stone-400 block">Phone:</span>
                            <span className="text-white font-medium">{selectedEnquiry.phone}</span>
                          </div>
                          <div>
                            <span className="text-stone-400 block">Preferred Contact:</span>
                            <span className="text-[#d4af37] font-semibold">{selectedEnquiry.preferredContact}</span>
                          </div>
                          <div>
                            <span className="text-stone-400 block">Category:</span>
                            <span className="text-white font-medium">{selectedEnquiry.category}</span>
                          </div>
                          <div>
                            <span className="text-stone-400 block">Enquiry Type:</span>
                            <span className="text-white font-medium">{selectedEnquiry.enquiryType}</span>
                          </div>
                          <div>
                            <span className="text-stone-400 block">Quantity / Budget:</span>
                            <span className="text-white font-medium">
                              {selectedEnquiry.quantity || 'N/A'} • {selectedEnquiry.budgetRange || 'Not specified'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Full Subject and Message Details */}
                      <div className="bg-stone-900/80 rounded-xl p-5 border border-stone-800 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                          Enquiry Subject & Message Details
                        </h4>
                        <p className="text-sm font-semibold text-white">
                          Subject: {selectedEnquiry.subject}
                        </p>
                        <div className="p-4 rounded-lg bg-[#14151c] border border-stone-800 text-xs text-stone-200 whitespace-pre-wrap leading-relaxed font-sans">
                          {selectedEnquiry.message}
                        </div>
                      </div>

                      {/* Internal Staff Notes */}
                      <div className="bg-stone-900/80 rounded-xl p-5 border border-stone-800 space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                            Internal Staff Notes (Private to Atelier)
                          </h4>
                        </div>
                        <textarea
                          rows={3}
                          placeholder="Record client fabric choices, fitting dates, quotation amounts..."
                          value={staffNotesEdit}
                          onChange={(e) => setStaffNotesEdit(e.target.value)}
                          className="w-full bg-[#14151c] border border-stone-800 rounded-lg p-3 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#c5a059]"
                        />
                        <button
                          onClick={() => updateEnquiryStatus(selectedEnquiry.id, selectedEnquiry.status, staffNotesEdit)}
                          disabled={statusUpdating}
                          className="px-4 py-2 rounded-md bg-stone-800 hover:bg-[#c5a059] text-stone-200 hover:text-stone-950 text-xs font-bold transition-all flex items-center gap-1.5"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>Save Staff Notes</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-stone-500">
                      <ListFilter className="w-12 h-12 stroke-1 text-stone-600 mb-3" />
                      <h4 className="text-sm font-semibold text-stone-400">No Enquiry Selected</h4>
                      <p className="text-xs text-stone-500 max-w-sm mt-1">
                        Select an enquiry from the list on the left to inspect customer details, reply directly, or track its progress.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Tab 2: Settings */}
            {activeTab === 'settings' && (
              <div className="flex-1 overflow-y-auto p-6 sm:p-10 max-w-4xl mx-auto w-full">
                <div className="mb-8">
                  <h3 className="font-serif-luxury text-2xl font-bold text-white mb-2">
                    Business Profile & Contact Configuration
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-400">
                    Update your official business details, WhatsApp customer care number, atelier address, and opening hours.
                    Changes take effect across the entire website immediately upon saving.
                  </p>
                </div>

                {saveSuccess && (
                  <div className="p-4 mb-6 rounded-lg bg-emerald-950/60 border border-emerald-500/50 text-emerald-300 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Business configuration saved successfully!</span>
                  </div>
                )}

                <form onSubmit={handleSaveSettings} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Business Name
                      </label>
                      <input
                        type="text"
                        value={formConfig.businessName}
                        onChange={(e) => setFormConfig({ ...formConfig, businessName: e.target.value })}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Tagline / Slogan
                      </label>
                      <input
                        type="text"
                        value={formConfig.tagline}
                        onChange={(e) => setFormConfig({ ...formConfig, tagline: e.target.value })}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Phone Call Desk
                      </label>
                      <input
                        type="text"
                        value={formConfig.phone}
                        onChange={(e) => setFormConfig({ ...formConfig, phone: e.target.value })}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-emerald-400 mb-1">
                        WhatsApp Number (Digits Only, with Country Code)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 2348031234567"
                        value={formConfig.whatsappNumber}
                        onChange={(e) => setFormConfig({ ...formConfig, whatsappNumber: e.target.value.replace(/[^0-9]/g, '') })}
                        className="w-full bg-stone-900 border border-emerald-500/50 rounded-lg p-2.5 text-xs text-white font-mono"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        WhatsApp Display Label
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. +234 (0) 803 123 4567"
                        value={formConfig.whatsappDisplay}
                        onChange={(e) => setFormConfig({ ...formConfig, whatsappDisplay: e.target.value })}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Business Email Address
                      </label>
                      <input
                        type="email"
                        value={formConfig.email}
                        onChange={(e) => setFormConfig({ ...formConfig, email: e.target.value })}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Opening Hours
                      </label>
                      <input
                        type="text"
                        value={formConfig.openingHours}
                        onChange={(e) => setFormConfig({ ...formConfig, openingHours: e.target.value })}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">
                      Atelier Address
                    </label>
                    <input
                      type="text"
                      value={formConfig.address}
                      onChange={(e) => setFormConfig({ ...formConfig, address: e.target.value })}
                      className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        value={formConfig.city}
                        onChange={(e) => setFormConfig({ ...formConfig, city: e.target.value })}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Country
                      </label>
                      <input
                        type="text"
                        value={formConfig.country}
                        onChange={(e) => setFormConfig({ ...formConfig, country: e.target.value })}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white"
                        required
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-800">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3">
                      Social Media Profiles
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block text-stone-400 mb-1">Instagram URL</label>
                        <input
                          type="text"
                          value={formConfig.socialLinks.instagram}
                          onChange={(e) =>
                            setFormConfig({
                              ...formConfig,
                              socialLinks: { ...formConfig.socialLinks, instagram: e.target.value },
                            })
                          }
                          className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-400 mb-1">Facebook URL</label>
                        <input
                          type="text"
                          value={formConfig.socialLinks.facebook}
                          onChange={(e) =>
                            setFormConfig({
                              ...formConfig,
                              socialLinks: { ...formConfig.socialLinks, facebook: e.target.value },
                            })
                          }
                          className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-400 mb-1">TikTok URL</label>
                        <input
                          type="text"
                          value={formConfig.socialLinks.tiktok}
                          onChange={(e) =>
                            setFormConfig({
                              ...formConfig,
                              socialLinks: { ...formConfig.socialLinks, tiktok: e.target.value },
                            })
                          }
                          className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-400 mb-1">LinkedIn URL</label>
                        <input
                          type="text"
                          value={formConfig.socialLinks.linkedin}
                          onChange={(e) =>
                            setFormConfig({
                              ...formConfig,
                              socialLinks: { ...formConfig.socialLinks, linkedin: e.target.value },
                            })
                          }
                          className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2 text-white"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={savingConfig}
                    className="py-3 px-8 rounded-lg bg-gold-gradient text-stone-950 font-bold uppercase tracking-wider text-xs shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
                  >
                    <Save className="w-4 h-4 text-stone-950" />
                    <span>{savingConfig ? 'Saving Settings...' : 'Save All Settings'}</span>
                  </button>
                </form>
              </div>
            )}

            {/* Tab 3: Deployment & Setup Guide */}
            {activeTab === 'checklist' && (
              <div className="flex-1 overflow-y-auto p-6 sm:p-10 max-w-4xl mx-auto w-full space-y-8">
                <div>
                  <h3 className="font-serif-luxury text-2xl font-bold text-white mb-2">
                    Production Launch & Business Setup Checklist
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-400">
                    Follow these step-by-step instructions to go live, verify email alerts, and start receiving verified enquiries for Melvin Textiles.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-5 rounded-xl bg-stone-900/80 border border-stone-800 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <span className="w-6 h-6 rounded-full bg-[#c5a059] text-stone-950 flex items-center justify-center text-xs">1</span>
                      <span>Configure Real WhatsApp & Business Phone Numbers</span>
                    </div>
                    <p className="text-xs text-stone-300 pl-8 leading-relaxed">
                      Go to the <strong>Business & Contact Settings</strong> tab right above. Enter your international WhatsApp phone number (e.g. <code className="bg-stone-950 px-1 py-0.5 rounded text-[#e4caa0]">2348030000000</code>). When visitors click the floating WhatsApp button or enquire, the conversation will open directly to your phone.
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-stone-900/80 border border-stone-800 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <span className="w-6 h-6 rounded-full bg-[#c5a059] text-stone-950 flex items-center justify-center text-xs">2</span>
                      <span>How Customer Enquiries Reach You</span>
                    </div>
                    <p className="text-xs text-stone-300 pl-8 leading-relaxed">
                      Every customer enquiry submitted on the website is immediately recorded in the server's database (<code className="text-stone-300">data/enquiries.json</code>) with anti-spam honeypot filtering and timestamping. You can review them anytime in the <strong>Enquiries</strong> tab, export them to CSV, or reply directly via WhatsApp or email.
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-stone-900/80 border border-stone-800 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <span className="w-6 h-6 rounded-full bg-[#c5a059] text-stone-950 flex items-center justify-center text-xs">3</span>
                      <span>Admin Passcode Security</span>
                    </div>
                    <p className="text-xs text-stone-300 pl-8 leading-relaxed">
                      The default passcode is <code className="text-amber-400 font-mono">melvin2025</code>. In production, configure the <code className="text-[#c5a059]">ADMIN_PASSWORD</code> environment variable in your hosting dashboard or <code className="text-stone-300">.env</code> to protect customer records.
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-stone-900/80 border border-stone-800 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <span className="w-6 h-6 rounded-full bg-[#c5a059] text-stone-950 flex items-center justify-center text-xs">4</span>
                      <span>Publishing & Hosting Instructions</span>
                    </div>
                    <div className="text-xs text-stone-300 pl-8 space-y-2 leading-relaxed">
                      <p>
                        To run or host the application in production:
                      </p>
                      <div className="bg-stone-950 p-3 rounded font-mono text-[11px] text-stone-300 space-y-1">
                        <div># 1. Build the production bundle</div>
                        <div className="text-[#e4caa0]">npm run build</div>
                        <div className="pt-2"># 2. Start the production full-stack server</div>
                        <div className="text-[#e4caa0]">npm start</div>
                      </div>
                      <p>
                        The server runs on standard Node.js (supported on Google Cloud Run, Render, Railway, DigitalOcean, or VPS) and serves both the Express API and the Vite frontend.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
