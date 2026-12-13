import React, { useEffect, useMemo, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  Lock,
  LogOut,
  RefreshCw,
  Download,
  Search,
  Phone,
  MessageCircle,
  Trash2,
  Save,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import {
  getSupabaseClient,
  getSupabaseConfig,
  isSupabaseConfigured,
  type EnquiryRecord,
  type EnquiryStatus,
} from '@/utils/supabase';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  new: 'bg-amber-100 text-amber-900 border-amber-200',
  quoted: 'bg-blue-100 text-blue-900 border-blue-200',
  booked: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  closed: 'bg-slate-100 text-slate-700 border-slate-200',
};

const STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: 'New',
  quoted: 'Quoted',
  booked: 'Booked',
  closed: 'Closed',
};

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function escapeCsv(val: string | null | undefined): string {
  const str = (val ?? '').replace(/"/g, '""');
  return `"${str}"`;
}

export const AdminDashboard: React.FC = () => {
  const configured = isSupabaseConfigured();
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(configured);

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  // Enquiries state
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | EnquiryStatus>('all');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedbackToast, setFeedbackToast] = useState('');

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const fetchEnquiries = async () => {
    const supabase = getSupabaseClient();
    if (!supabase || !session) return;
    setLoadingData(true);
    setDataError('');

    const { tableName } = getSupabaseConfig();
    const { data, error } = await supabase
      .from(tableName)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setDataError(error.message || 'Could not load enquiries. Check RLS policies and table setup.');
    } else {
      const rows = (data || []) as EnquiryRecord[];
      setEnquiries(rows);
      const drafts: Record<string, string> = {};
      rows.forEach((r) => {
        drafts[r.id] = r.admin_notes || '';
      });
      setNoteDrafts(drafts);
    }
    setLoadingData(false);
  };

  useEffect(() => {
    if (session) {
      fetchEnquiries();
    } else {
      setEnquiries([]);
    }
  }, [session]);

  const showToast = (msg: string) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(''), 3000);
  };

  const handleLogin = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setLoginError('');
    setSigningIn(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setSigningIn(false);

    if (error) {
      setLoginError(error.message || 'Invalid email or password.');
    } else {
      setPassword('');
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const handleStatusChange = async (id: string, nextStatus: EnquiryStatus) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setSavingId(id);
    const { tableName } = getSupabaseConfig();
    const { error } = await supabase
      .from(tableName)
      .update({ status: nextStatus })
      .eq('id', id);
    setSavingId(null);

    if (error) {
      setDataError(error.message);
    } else {
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
      );
      showToast(`Status updated to "${STATUS_LABELS[nextStatus]}".`);
    }
  };

  const handleSaveNotes = async (id: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setSavingId(id);
    const { tableName } = getSupabaseConfig();
    const nextNotes = noteDrafts[id] ?? '';
    const { error } = await supabase
      .from(tableName)
      .update({ admin_notes: nextNotes })
      .eq('id', id);
    setSavingId(null);

    if (error) {
      setDataError(error.message);
    } else {
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, admin_notes: nextNotes } : item))
      );
      showToast('Admin notes saved.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this enquiry permanently? This cannot be undone.')) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setSavingId(id);
    const { tableName } = getSupabaseConfig();
    const { error } = await supabase.from(tableName).delete().eq('id', id);
    setSavingId(null);

    if (error) {
      setDataError(error.message);
    } else {
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      showToast('Enquiry deleted.');
    }
  };

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      const haystack = [
        item.customer_name,
        item.mobile,
        item.email || '',
        item.pickup_location,
        item.delivery_location,
        item.vehicle_preference || '',
        item.cargo_type,
        item.admin_notes || '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [enquiries, searchQuery, statusFilter]);

  const counts = useMemo(() => {
    return {
      total: enquiries.length,
      new: enquiries.filter((e) => e.status === 'new').length,
      quoted: enquiries.filter((e) => e.status === 'quoted').length,
      booked: enquiries.filter((e) => e.status === 'booked').length,
    };
  }, [enquiries]);

  const exportCsv = () => {
    const headers = [
      'Created At',
      'Status',
      'Customer Name',
      'Mobile',
      'Email',
      'Pickup Location',
      'Delivery Location',
      'Vehicle Preference',
      'Cargo Type',
      'Cargo Weight',
      'Requirements',
      'Source Page',
      'Admin Notes',
    ];
    const rows = filteredEnquiries.map((r) =>
      [
        r.created_at,
        r.status,
        r.customer_name,
        r.mobile,
        r.email,
        r.pickup_location,
        r.delivery_location,
        r.vehicle_preference,
        r.cargo_type,
        r.cargo_weight,
        r.requirements,
        r.source_page,
        r.admin_notes,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transport-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!configured) {
    return (
      <div className="max-w-3xl mx-auto rounded-2xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <AlertCircle className="w-6 h-6" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-[#10243A]">
              Connect Supabase to Enable the Admin Enquiries Panel
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Static GitHub Pages sites require Supabase Auth + Postgres for secure, cross-device
              enquiry storage and server-verified login.
            </p>
          </div>
        </div>

        <ol className="space-y-4 text-sm text-slate-700 list-decimal pl-5">
          <li>
            Create a free project at{' '}
            <a
              href="https://supabase.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F47B35] font-semibold underline"
            >
              supabase.com
            </a>{' '}
            and run the SQL inside <code className="bg-slate-100 px-1.5 py-0.5 rounded">supabase/schema.sql</code> in the Supabase SQL Editor.
          </li>
          <li>
            In Supabase <strong>Authentication → Providers → Email</strong>, disable public sign-ups, then create your admin user under <strong>Authentication → Users → Add user</strong>.
          </li>
          <li>
            Add <code className="bg-slate-100 px-1.5 py-0.5 rounded">PUBLIC_SUPABASE_URL</code> and{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded">PUBLIC_SUPABASE_ANON_KEY</code> to a{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded">.env</code> file (or GitHub Actions repository variables, or in <code className="bg-slate-100 px-1.5 py-0.5 rounded">src/data/company.ts</code>) and rebuild.
          </li>
        </ol>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="max-w-md mx-auto rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-600">
        Checking authentication session...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="max-w-md mx-auto rounded-2xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10243A] text-[#F47B35] mx-auto">
            <Lock className="w-6 h-6" />
          </span>
          <h2 className="text-xl font-bold text-[#10243A]">Dispatch Admin Login</h2>
          <p className="text-xs text-slate-500">
            Sign in with your Supabase-authenticated admin email and password to view submitted
            quote requests.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-semibold text-[#10243A] mb-1.5">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@yourcompany.in"
              className="w-full rounded-xl border border-slate-300 focus:border-[#10243A] px-3.5 py-2.5 text-sm text-[#202B36]"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold text-[#10243A] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-slate-300 focus:border-[#10243A] pl-3.5 pr-10 py-2.5 text-sm text-[#202B36]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#10243A] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {loginError && (
            <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700 flex items-start gap-2" role="alert">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{loginError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={signingIn}
            className="w-full rounded-xl bg-[#10243A] hover:bg-[#193554] disabled:opacity-60 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            {signingIn ? 'Signing In...' : 'Sign In to Admin Panel'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <ShieldCheck className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#10243A]">Quote Enquiries Dashboard</h2>
            <p className="text-xs text-slate-500">Signed in as {session.user.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={fetchEnquiries}
            disabled={loadingData}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-semibold text-[#10243A] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={exportCsv}
            disabled={filteredEnquiries.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-50 px-3 py-2 text-xs font-semibold text-[#10243A] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#F47B35]" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#10243A] hover:bg-[#193554] px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold uppercase text-slate-500">Total Enquiries</p>
          <p className="text-2xl font-extrabold text-[#10243A] mt-1">{counts.total}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold uppercase text-amber-700">New Requests</p>
          <p className="text-2xl font-extrabold text-amber-700 mt-1">{counts.new}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold uppercase text-blue-700">Quoted</p>
          <p className="text-2xl font-extrabold text-blue-700 mt-1">{counts.quoted}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold uppercase text-emerald-700">Booked</p>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1">{counts.booked}</p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by customer, mobile, city, vehicle, cargo..."
            className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-2 text-sm text-[#202B36]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {(['all', 'new', 'quoted', 'booked', 'closed'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#10243A] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {st === 'all' ? 'All' : STATUS_LABELS[st]}
            </button>
          ))}
        </div>
      </div>

      {feedbackToast && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-800 flex items-center gap-2" role="status">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {feedbackToast}
        </div>
      )}

      {dataError && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700 flex items-center gap-2" role="alert">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {dataError}
        </div>
      )}

      {/* Enquiries List */}
      {loadingData && enquiries.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
          Loading submitted quote requests...
        </div>
      ) : filteredEnquiries.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center space-y-2">
          <Truck className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-[#10243A]">No enquiries match the current view</p>
          <p className="text-xs text-slate-500">
            New quote submissions from your website forms will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEnquiries.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-xs"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${STATUS_BADGE[item.status]}`}
                    >
                      {STATUS_LABELS[item.status]}
                    </span>
                    <span className="text-xs text-slate-500">{formatDateTime(item.created_at)}</span>
                    {item.source_page && (
                      <span className="text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {item.source_page}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[#10243A]">{item.customer_name}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <a
                      href={`tel:${item.mobile}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#10243A] hover:text-[#F47B35]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#F47B35]" />
                      {item.mobile}
                    </a>
                    {item.email && <span>• {item.email}</span>}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <select
                    aria-label={`Change status for ${item.customer_name}`}
                    value={item.status}
                    disabled={savingId === item.id}
                    onChange={(e) => handleStatusChange(item.id, e.target.value as EnquiryStatus)}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#10243A]"
                  >
                    <option value="new">New</option>
                    <option value="quoted">Quoted</option>
                    <option value="booked">Booked</option>
                    <option value="closed">Closed</option>
                  </select>

                  <a
                    href={buildWhatsAppUrl({
                      customerName: item.customer_name,
                      pickupCity: item.pickup_location,
                      deliveryCity: item.delivery_location,
                      vehicleName: item.vehicle_preference || undefined,
                      cargoType: item.cargo_type,
                      cargoWeight: item.cargo_weight || undefined,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#15803D] hover:bg-[#166534] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Reply
                  </a>

                  <button
                    type="button"
                    disabled={savingId === item.id}
                    onClick={() => handleDelete(item.id)}
                    aria-label={`Delete enquiry from ${item.customer_name}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 hover:bg-red-600 text-red-700 hover:text-white px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-xl bg-slate-50 border border-slate-100 p-3.5 text-xs">
                <div>
                  <dt className="text-slate-500">Route</dt>
                  <dd className="font-semibold text-[#10243A] mt-0.5">
                    {item.pickup_location} → {item.delivery_location}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Vehicle Preference</dt>
                  <dd className="font-semibold text-[#10243A] mt-0.5">
                    {item.vehicle_preference || 'Recommend best fit'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Cargo Type</dt>
                  <dd className="font-semibold text-[#10243A] mt-0.5">{item.cargo_type}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Approx. Weight</dt>
                  <dd className="font-semibold text-[#10243A] mt-0.5">
                    {item.cargo_weight || 'Not specified'}
                  </dd>
                </div>
                {item.requirements && (
                  <div className="sm:col-span-2 lg:col-span-4 pt-1 border-t border-slate-200/70">
                    <dt className="text-slate-500">Customer Notes</dt>
                    <dd className="text-slate-700 mt-0.5">{item.requirements}</dd>
                  </div>
                )}
              </dl>

              {/* Admin Notes */}
              <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                <input
                  type="text"
                  value={noteDrafts[item.id] ?? ''}
                  onChange={(e) =>
                    setNoteDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                  }
                  placeholder="Internal dispatch notes (quoted rate, assigned truck/driver, follow-up)..."
                  aria-label={`Admin notes for ${item.customer_name}`}
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-[#202B36]"
                />
                <button
                  type="button"
                  disabled={savingId === item.id}
                  onClick={() => handleSaveNotes(item.id)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3.5 py-2 text-xs font-semibold text-[#10243A] cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5 text-[#F47B35]" /> Save Note
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
