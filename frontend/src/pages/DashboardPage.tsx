import { useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { LeadsTable } from '../components/leads/LeadsTable';
import { LeadForm } from '../components/leads/LeadForm';
import { Pagination } from '../components/ui/Pagination';
import { useDebounce } from '../hooks/useDebounce';
import { useLeads } from '../hooks/useLeads';
import { leadsAPI } from '../api/services';
import { Lead, LeadFilters, SortOrder } from '../types';
import toast from 'react-hot-toast';

export const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Omit<LeadFilters, 'search'>>({
    status: '', source: '', sort: 'latest', page: 1,
  });
  const [showForm, setShowForm] = useState(false);
  const [editLead, setEditLead] = useState<Lead | null>(null);
  const [exporting, setExporting] = useState(false);

  const debouncedSearch = useDebounce(search, 400);
  const { leads, meta, isLoading, refetch } = useLeads(debouncedSearch, filters);

  const handleDelete = useCallback(async (id: string) => {
    if (!window.confirm('Delete this lead?')) return;
    try {
      await leadsAPI.deleteLead(id);
      toast.success('Lead deleted');
      refetch();
    } catch {
      toast.error('Failed to delete lead');
    }
  }, [refetch]);

  const handleExport = async () => {
    setExporting(true);
    try {
      const { data } = await leadsAPI.exportCSV();
      const url = URL.createObjectURL(new Blob([data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'leads.csv';
      a.click();
      URL.revokeObjectURL(url);
      toast.success('CSV exported!');
    } catch {
      toast.error('Export failed');
    } finally {
      setExporting(false);
    }
  };

  const handleEdit = (lead: Lead) => {
    setEditLead(lead);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditLead(null);
  };

  const setPage = (page: number) => setFilters(f => ({ ...f, page }));

  const stats = {
    total: meta?.total ?? 0,
    new: leads.filter(l => l.status === 'New').length,
    qualified: leads.filter(l => l.status === 'Qualified').length,
    lost: leads.filter(l => l.status === 'Lost').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">SL</span>
          </div>
          <span className="font-semibold text-gray-900">Smart Leads</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-medium text-blue-700">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm text-gray-600 hidden sm:block">{user?.name}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${user?.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>
              {user?.role}
            </span>
          </div>
          <button onClick={logout} className="text-sm text-gray-400 hover:text-gray-600">
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total leads', value: stats.total, color: 'text-gray-900' },
            { label: 'New', value: stats.new, color: 'text-blue-600' },
            { label: 'Qualified', value: stats.qualified, color: 'text-green-600' },
            { label: 'Lost', value: stats.lost, color: 'text-red-500' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4">
              <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
              <p className={`text-2xl font-semibold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          {/* Toolbar */}
          <div className="p-4 border-b border-gray-50 flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1); }}
                className="pl-9 pr-4 py-2 w-full border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-2 flex-wrap">
              <select
                value={filters.status}
                onChange={e => { setFilters(f => ({ ...f, status: e.target.value, page: 1 })); }}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All status</option>
                {['New', 'Contacted', 'Qualified', 'Lost'].map(s => <option key={s}>{s}</option>)}
              </select>

              <select
                value={filters.source}
                onChange={e => { setFilters(f => ({ ...f, source: e.target.value, page: 1 })); }}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All sources</option>
                {['Website', 'Instagram', 'Referral'].map(s => <option key={s}>{s}</option>)}
              </select>

              <select
                value={filters.sort}
                onChange={e => { setFilters(f => ({ ...f, sort: e.target.value as SortOrder, page: 1 })); }}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="latest">Latest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </div>

            {/* Actions */}
            <div className="flex gap-2 ml-auto">
              {user?.role === 'admin' && (
                <button
                  onClick={handleExport}
                  disabled={exporting}
                  className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-2 text-sm hover:bg-gray-50 disabled:opacity-50"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  {exporting ? 'Exporting...' : 'Export CSV'}
                </button>
              )}
              <button
                onClick={() => { setEditLead(null); setShowForm(true); }}
                className="flex items-center gap-1.5 bg-blue-600 text-white rounded-lg px-4 py-2 text-sm hover:bg-blue-700"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Lead
              </button>
            </div>
          </div>

          {/* Table */}
          <LeadsTable
            leads={leads}
            isLoading={isLoading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          {/* Pagination */}
          {meta && meta.totalPages > 1 && (
            <Pagination meta={meta} onPageChange={setPage} />
          )}
        </div>
      </div>

      {/* Lead Form Modal */}
      {showForm && (
        <LeadForm
          lead={editLead}
          onClose={handleCloseForm}
          onSuccess={refetch}
        />
      )}
    </div>
  );
};