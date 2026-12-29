import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Mail,
  MapPin,
  MessageSquareMore,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import PageHeader from '../Components/PageHeader';
import {
  deleteContact,
  getContacts,
  updateContactStatus,
} from '../Api/contactApi';
import { adminToast, showConfirmAlert } from '../utils/alerts';

const STATUS_TABS = [
  { key: 'All', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'contacted', label: 'Contacted' },
  { key: 'closed', label: 'Closed' },
];

const STATUS_BADGE = {
  new: 'bg-amber-50 text-[#8E6234] ring-1 ring-amber-200',
  contacted: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
  closed: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
};

function formatDiscipline(item) {
  if (item.discipline === 'Other' && item.otherDiscipline) {
    return `Other — ${item.otherDiscipline}`;
  }
  return item.discipline || 'Architecture';
}

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function Inquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [filter, setFilter] = useState('All');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const loadInquiries = useCallback(async () => {
    setLoading(true);
    setFetchError('');
    try {
      const params = {
        page,
        limit: 10,
        sortBy: 'createdAt',
        sortOrder: 'desc',
      };
      if (filter !== 'All') params.status = filter;
      if (searchQuery) params.search = searchQuery;

      const response = await getContacts(params);
      setInquiries(response.data?.items || []);
      if (response.data?.pagination) {
        setPagination(response.data.pagination);
      }
    } catch (err) {
      setFetchError(err.message || 'Unable to load inquiries.');
    } finally {
      setLoading(false);
    }
  }, [page, filter, searchQuery]);

  useEffect(() => {
    loadInquiries();
  }, [loadInquiries]);

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    setPage(1);
  };

  const handleStatusChange = async (id, nextStatus) => {
    setUpdatingId(id);
    try {
      const response = await updateContactStatus(id, nextStatus);
      const updated = response.data;
      setInquiries((prev) =>
        prev.map((row) => (row._id === id ? { ...row, status: updated?.status || nextStatus } : row))
      );
      if (selectedInquiry?._id === id) {
        setSelectedInquiry((prev) => (prev ? { ...prev, status: updated?.status || nextStatus } : null));
      }
      adminToast.success(`Status updated to "${nextStatus}".`);
    } catch (err) {
      adminToast.error(err.message || 'Failed to update inquiry status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (item) => {
    const confirmed = await showConfirmAlert({
      title: `Delete inquiry from ${item.name}?`,
      text: 'This record will be permanently removed from MongoDB.',
      confirmText: 'Yes, Delete',
    });
    if (!confirmed) return;

    try {
      await deleteContact(item._id);
      if (selectedInquiry?._id === item._id) {
        setSelectedInquiry(null);
      }
      adminToast.success(`Inquiry from ${item.name} deleted.`);
      loadInquiries();
    } catch (err) {
      adminToast.error(err.message || 'Failed to delete inquiry.');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Consultations"
        title="Client Inquiries"
        description="Manage live consultation requests submitted from the Abhikarm Contact Us form."
        icon={MessageSquareMore}
        actions={
          <button
            type="button"
            onClick={loadInquiries}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2 text-xs font-medium text-[#0B0F17] transition-colors hover:border-[#B4834E] disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        }
      />

      {/* Filter Tabs & Search */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2DFD7] bg-white p-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleFilterChange(tab.key)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                filter === tab.key
                  ? 'bg-[#B4834E] text-white'
                  : 'border border-[#D8D3C8] bg-[#FAF8F4] text-[#5A606D] hover:border-[#B4834E] hover:text-[#0B0F17]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5A606D]" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search name, phone, email, city..."
            className="w-full rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] py-2 pr-3 pl-9 text-sm outline-none focus:border-[#B4834E] focus:bg-white"
          />
        </div>
      </div>

      {fetchError && (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-5 py-3.5 text-sm text-red-700">
          <span>{fetchError}</span>
          <button
            type="button"
            onClick={loadInquiries}
            className="rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* Inquiries Table */}
      <div className="overflow-hidden rounded-xl border border-[#E2DFD7] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF8F4] text-[11px] tracking-[0.08em] text-[#5A606D] uppercase">
              <tr>
                <th className="px-5 py-3.5 font-medium">Client</th>
                <th className="px-5 py-3.5 font-medium">Contact</th>
                <th className="px-5 py-3.5 font-medium">Discipline / Scope</th>
                <th className="px-5 py-3.5 font-medium">Received</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
                <th className="px-5 py-3.5 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE4]">
              {loading && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-[#5A606D]">
                    Loading inquiries...
                  </td>
                </tr>
              )}

              {!loading &&
                inquiries.map((item) => (
                  <tr key={item._id} className="hover:bg-[#FAF8F4]/70">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-[#0B0F17]">{item.name}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-[#5A606D]">
                        <MapPin className="h-3 w-3 text-[#8E6234]" />
                        <span>{item.location || 'Not specified'}</span>
                      </p>
                    </td>

                    <td className="px-5 py-3.5 text-xs text-[#2E3440]">
                      <div className="space-y-1">
                        <a
                          href={`tel:${item.phone}`}
                          className="flex items-center gap-1.5 font-medium text-[#0B0F17] hover:text-[#8E6234]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#8E6234]" />
                          <span>{item.phone}</span>
                        </a>
                        <a
                          href={`mailto:${item.email}`}
                          className="flex items-center gap-1.5 text-[#5A606D] hover:text-[#8E6234]"
                        >
                          <Mail className="h-3.5 w-3.5 text-[#8E6234]" />
                          <span>{item.email}</span>
                        </a>
                      </div>
                    </td>

                    <td className="px-5 py-3.5 text-xs text-[#2E3440]">
                      <p className="font-medium text-[#0B0F17]">{formatDiscipline(item)}</p>
                      {item.area && <p className="mt-0.5 text-[#5A606D]">Area: {item.area}</p>}
                    </td>

                    <td className="px-5 py-3.5 text-xs text-[#5A606D]">
                      {formatDate(item.createdAt)}
                    </td>

                    <td className="px-5 py-3.5">
                      <select
                        value={item.status}
                        disabled={updatingId === item._id}
                        onChange={(e) => handleStatusChange(item._id, e.target.value)}
                        aria-label={`Status for ${item.name}`}
                        className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize outline-none ${
                          STATUS_BADGE[item.status] || STATUS_BADGE.new
                        }`}
                      >
                        <option value="new">new</option>
                        <option value="contacted">contacted</option>
                        <option value="closed">closed</option>
                      </select>
                    </td>

                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedInquiry(item)}
                          title="View Details"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2DFD7] text-[#0B0F17] hover:border-[#B4834E] hover:text-[#8E6234]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          title="Delete Inquiry"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2DFD7] text-red-600 hover:border-red-300 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {!loading && inquiries.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-[#5A606D]">
                    No inquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#EFECE4] bg-[#FAF8F4]/60 px-5 py-3.5 text-xs text-[#5A606D] sm:flex-row">
          <p>
            Page <span className="font-semibold text-[#0B0F17]">{pagination.page}</span> of{' '}
            <span className="font-semibold text-[#0B0F17]">{pagination.totalPages}</span> ·{' '}
            <span className="font-semibold text-[#0B0F17]">{pagination.total}</span> total
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!pagination.hasPrevPage || loading}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-[#D8D3C8] bg-white px-3 py-1.5 font-medium text-[#0B0F17] hover:border-[#B4834E] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              disabled={!pagination.hasNextPage || loading}
              onClick={() => setPage((p) => p + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#D8D3C8] bg-white px-3 py-1.5 font-medium text-[#0B0F17] hover:border-[#B4834E] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Inquiry Details Modal */}
      {selectedInquiry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F17]/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedInquiry(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#E2DFD7] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#EFECE4] pb-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8E6234] uppercase">
                  Inquiry Details
                </p>
                <h3 className="mt-1 text-xl font-semibold text-[#0B0F17]">
                  {selectedInquiry.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                aria-label="Close modal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2DFD7] text-[#5A606D] hover:bg-[#FAF8F4] hover:text-[#0B0F17]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg bg-[#FAF8F4] p-3">
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[#8E6234] uppercase">
                    Phone
                  </p>
                  <p className="mt-1 font-medium text-[#0B0F17]">{selectedInquiry.phone}</p>
                </div>
                <div className="rounded-lg bg-[#FAF8F4] p-3">
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[#8E6234] uppercase">
                    Email
                  </p>
                  <p className="mt-1 break-all font-medium text-[#0B0F17]">
                    {selectedInquiry.email}
                  </p>
                </div>
                <div className="rounded-lg bg-[#FAF8F4] p-3">
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[#8E6234] uppercase">
                    Discipline / Scope
                  </p>
                  <p className="mt-1 font-medium text-[#0B0F17]">
                    {formatDiscipline(selectedInquiry)}
                  </p>
                </div>
                <div className="rounded-lg bg-[#FAF8F4] p-3">
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[#8E6234] uppercase">
                    Plot / Area Size
                  </p>
                  <p className="mt-1 font-medium text-[#0B0F17]">
                    {selectedInquiry.area || 'Not specified'}
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-[#FAF8F4] p-3">
                <p className="text-[10px] font-semibold tracking-[0.12em] text-[#8E6234] uppercase">
                  Site / Location
                </p>
                <p className="mt-1 text-[#0B0F17]">
                  {selectedInquiry.location || 'Not specified'}
                </p>
              </div>

              <div className="rounded-lg bg-[#FAF8F4] p-3">
                <p className="text-[10px] font-semibold tracking-[0.12em] text-[#8E6234] uppercase">
                  Project Brief
                </p>
                <p className="mt-1 leading-relaxed text-[#2E3440]">
                  {selectedInquiry.brief || 'No project brief provided.'}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#EFECE4] pt-4">
              <span className="text-xs text-[#5A606D]">
                Submitted on {formatDate(selectedInquiry.createdAt)}
              </span>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="rounded-lg bg-[#0B0F17] px-4 py-2 text-xs font-medium tracking-[0.08em] text-white uppercase hover:bg-[#B4834E]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
