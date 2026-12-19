import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Eye,
  FileText,
  Images,
  MessageSquareMore,
  Plus,
  Trash2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  deleteContact,
  getContacts,
  updateContactStatus,
} from '../Api/contactApi';
import { adminToast, showConfirmAlert, showSuccessAlert } from '../utils/alerts';

const STATS_CARDS = [
  { label: 'Published Projects', value: '48', meta: '9 Sectors Active', icon: Building2 },
  { label: 'Gallery Plates', value: '30', meta: 'WebP Optimized', icon: Images },
  { label: 'Client Partners', value: '22', meta: 'Govt · PSU · Corporate', icon: CheckCircle2 },
  { label: 'Journal Articles', value: '10', meta: 'Architectural Notes', icon: FileText },
];

export default function Dashboard() {
  const [inquiries, setInquiries] = useState([]);
  const [loadingInquiries, setLoadingInquiries] = useState(true);

  useEffect(() => {
    let active = true;
    getContacts({ page: 1, limit: 5, sortBy: 'createdAt', sortOrder: 'desc' })
      .then((res) => {
        if (active) {
          setInquiries(res.data?.items || []);
        }
      })
      .catch(() => {
        if (active) setInquiries([]);
      })
      .finally(() => {
        if (active) setLoadingInquiries(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleMarkContacted = async (id) => {
    try {
      await updateContactStatus(id, 'contacted');
      setInquiries((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status: 'contacted' } : item))
      );
      adminToast.success('Inquiry marked as Contacted.');
    } catch (err) {
      adminToast.error(err.message || 'Failed to update status.');
    }
  };

  const handleDeleteInquiry = async (item) => {
    const confirmed = await showConfirmAlert({
      title: `Remove ${item.name}?`,
      text: `This will remove the inquiry from ${item.name}${item.location ? ` (${item.location})` : ''}.`,
      confirmText: 'Yes, Remove',
    });
    if (!confirmed) return;

    try {
      await deleteContact(item._id);
      setInquiries((prev) => prev.filter((row) => row._id !== item._id));
      adminToast.success(`Inquiry from ${item.name} removed.`);
    } catch (err) {
      adminToast.error(err.message || 'Failed to delete inquiry.');
    }
  };

  const handleQuickAddProject = () => {
    showSuccessAlert(
      'Ready to Create Project',
      'Projects API module can now be connected to backend POST /api/projects.'
    );
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2DFD7] bg-white p-5 md:flex-row md:items-center md:p-6">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8E6234] uppercase">
            Studio Overview
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[#0B0F17] md:text-2xl">
            Welcome to ABHIKARM Control Centre
          </h2>
          <p className="mt-1 text-sm text-[#5A606D]">
            Monitor portfolio projects, gallery plates, client rosters, and site consultation leads.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => adminToast.success('Toast notifications working cleanly!')}
            className="rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-4 py-2.5 text-xs font-medium tracking-[0.06em] text-[#0B0F17] uppercase transition-colors hover:border-[#B4834E]"
          >
            Test Toast
          </button>
          <button
            type="button"
            onClick={handleQuickAddProject}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B0F17] px-4 py-2.5 text-xs font-medium tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#B4834E]"
          >
            <Plus className="h-4 w-4" />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-xl border border-[#E2DFD7] bg-white p-5 transition-all hover:border-[#B4834E]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#5A606D]">{card.label}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FAF8F4] text-[#8E6234]">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-[#0B0F17]">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-[#8E6234]">{card.meta}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Inquiries Table + Quick Links */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_0.9fr]">
        <div className="overflow-hidden rounded-xl border border-[#E2DFD7] bg-white">
          <div className="flex items-center justify-between border-b border-[#E2DFD7] px-5 py-4">
            <div className="flex items-center gap-2">
              <MessageSquareMore className="h-4 w-4 text-[#8E6234]" />
              <h3 className="text-sm font-semibold text-[#0B0F17]">
                Recent Consultation Inquiries
              </h3>
            </div>
            <Link
              to="/inquiries"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#8E6234] hover:underline"
            >
              <span>View All</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF8F4] text-[11px] tracking-[0.08em] text-[#5A606D] uppercase">
                <tr>
                  <th className="px-5 py-3 font-medium">Client / Lead</th>
                  <th className="px-5 py-3 font-medium">Discipline</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4]">
                {loadingInquiries && (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-sm text-[#5A606D]">
                      Loading recent inquiries...
                    </td>
                  </tr>
                )}
                {!loadingInquiries &&
                  inquiries.map((row) => (
                    <tr key={row._id} className="hover:bg-[#FAF8F4]/60">
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-[#0B0F17]">{row.name}</p>
                        <p className="text-xs text-[#5A606D]">
                          {row.location || row.phone}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#2E3440]">
                        {row.discipline === 'Other' && row.otherDiscipline
                          ? `Other — ${row.otherDiscipline}`
                          : row.discipline}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                            row.status === 'closed'
                              ? 'bg-emerald-50 text-emerald-700'
                              : row.status === 'contacted'
                                ? 'bg-blue-50 text-blue-700'
                                : 'bg-amber-50 text-[#8E6234]'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {row.status === 'new' && (
                            <button
                              type="button"
                              onClick={() => handleMarkContacted(row._id)}
                              title="Mark Contacted"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2DFD7] text-[#0B0F17] hover:border-[#B4834E] hover:text-[#8E6234]"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteInquiry(row)}
                            title="Delete Inquiry"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2DFD7] text-red-600 hover:border-red-300 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                {!loadingInquiries && inquiries.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-sm text-[#5A606D]">
                      No inquiries yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Portfolio Sectors Summary */}
        <div className="rounded-xl border border-[#E2DFD7] bg-white p-5">
          <h3 className="text-sm font-semibold text-[#0B0F17]">Active Portfolio Categories</h3>
          <p className="mt-1 text-xs text-[#5A606D]">
            Synchronized with public showcase filters.
          </p>

          <div className="mt-4 space-y-3">
            {[
              { name: 'Institute (KV & Model Schools)', count: 7 },
              { name: 'Government Projects', count: 6 },
              { name: 'Residential & Group Housing', count: 16 },
              { name: 'Hospitality & Banquets', count: 7 },
              { name: 'Commercial & Retail', count: 7 },
              { name: 'Interiors', count: 5 },
              { name: 'Health & Hospitals', count: 3 },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-lg border border-[#EFECE4] bg-[#FAF8F4] px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-[#0B0F17]">{item.name}</span>
                <span className="rounded-md bg-white px-2 py-0.5 font-semibold text-[#8E6234] ring-1 ring-[#E2DFD7]">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
