import { useMemo, useState } from 'react';
import { Check, Eye, MessageSquareMore, Phone, Trash2 } from 'lucide-react';
import PageHeader from '../Components/PageHeader';
import { adminToast, showConfirmAlert, showSuccessAlert } from '../utils/alerts';

const INITIAL_LIST = [
  {
    id: 'INQ-105',
    name: 'Dr. Ashish Tiwari',
    phone: '9839011223',
    discipline: 'Health / Hospital',
    location: 'Gomti Nagar, Lucknow',
    message: 'Looking for complete architectural design for a 60-bed multi-specialty clinic.',
    status: 'New',
  },
  {
    id: 'INQ-104',
    name: 'Rajeshwari Developers',
    phone: '9415022334',
    discipline: 'Residential Towers',
    location: 'Shaheed Path, Lucknow',
    message: 'Group housing master plan and high-rise facade design inquiry.',
    status: 'New',
  },
  {
    id: 'INQ-103',
    name: 'U.P.P.C.L. Unit 12',
    phone: '9918044556',
    discipline: 'Institute Campus',
    location: 'Jhansi, U.P.',
    message: 'Administrative and training block architectural consultancy.',
    status: 'Reviewed',
  },
  {
    id: 'INQ-102',
    name: 'Rahi Hospitality Group',
    phone: '9792077889',
    discipline: 'Hospitality',
    location: 'Bareilly, U.P.',
    message: 'Boutique hotel facade renovation and banquet interior planning.',
    status: 'Reviewed',
  },
];

export default function Inquiries() {
  const [inquiries, setInquiries] = useState(INITIAL_LIST);
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return inquiries;
    return inquiries.filter((item) => item.status === filter);
  }, [inquiries, filter]);

  const handleView = (item) => {
    showSuccessAlert(
      `${item.name} (${item.id})`,
      `${item.discipline} · ${item.location} · Phone: ${item.phone} — "${item.message}"`
    );
  };

  const handleMarkReviewed = (id) => {
    setInquiries((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: 'Reviewed' } : row))
    );
    adminToast.success(`Inquiry ${id} marked as Reviewed.`);
  };

  const handleDelete = async (item) => {
    const confirmed = await showConfirmAlert({
      title: `Delete ${item.id}?`,
      text: `Remove consultation inquiry from ${item.name}?`,
      confirmText: 'Yes, Delete',
    });
    if (!confirmed) return;

    setInquiries((prev) => prev.filter((row) => row.id !== item.id));
    adminToast.success(`Inquiry ${item.id} deleted.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Consultations"
        title="Client Inquiries"
        description="Track consultation leads submitted from the public studio website."
        icon={MessageSquareMore}
        actions={
          <div className="flex gap-1.5">
            {['All', 'New', 'Reviewed'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  filter === tab
                    ? 'bg-[#B4834E] text-white'
                    : 'border border-[#D8D3C8] bg-[#FAF8F4] text-[#5A606D] hover:border-[#B4834E]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        }
      />

      <div className="overflow-hidden rounded-xl border border-[#E2DFD7] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF8F4] text-[11px] tracking-[0.08em] text-[#5A606D] uppercase">
              <tr>
                <th className="px-5 py-3.5 font-medium">ID</th>
                <th className="px-5 py-3.5 font-medium">Client</th>
                <th className="px-5 py-3.5 font-medium">Phone</th>
                <th className="px-5 py-3.5 font-medium">Discipline</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
                <th className="px-5 py-3.5 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE4]">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#FAF8F4]/70">
                  <td className="px-5 py-3.5 text-xs font-semibold text-[#8E6234]">{item.id}</td>
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-[#0B0F17]">{item.name}</p>
                    <p className="text-xs text-[#5A606D]">{item.location}</p>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[#2E3440]">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-[#8E6234]" />
                      {item.phone}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[#2E3440]">{item.discipline}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        item.status === 'Reviewed'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-[#8E6234]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleView(item)}
                        title="View Details"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2DFD7] text-[#0B0F17] hover:border-[#B4834E] hover:text-[#8E6234]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      {item.status !== 'Reviewed' && (
                        <button
                          type="button"
                          onClick={() => handleMarkReviewed(item.id)}
                          title="Mark Reviewed"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2DFD7] text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        title="Delete"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2DFD7] text-red-600 hover:border-red-300 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-sm text-[#5A606D]">
                    No inquiries found for "{filter}".
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
