import { useState } from 'react';
import { Building, Plus, Trash2, Users } from 'lucide-react';
import PageHeader from '../Components/PageHeader';
import { adminToast, showConfirmAlert, showSuccessAlert } from '../utils/alerts';

const INITIAL_CLIENTS = [
  { id: 'CLN-01', name: 'Kendriya Vidyalaya Sangathan', sector: 'Government & Education', city: 'New Delhi / U.P.' },
  { id: 'CLN-02', name: 'CSJM University Kanpur', sector: 'Institutional', city: 'Kanpur' },
  { id: 'CLN-03', name: 'Uttar Pradesh Irrigation Dept.', sector: 'Government Authority', city: 'Lucknow' },
  { id: 'CLN-04', name: 'United Infracity Developers', sector: 'Corporate Real Estate', city: 'Lucknow' },
  { id: 'CLN-05', name: 'State Bank of India', sector: 'Banking & PSU', city: 'Lucknow Circle' },
  { id: 'CLN-06', name: 'Rahi Hospitality Group', sector: 'Hospitality', city: 'Bareilly' },
];

export default function Clients() {
  const [clients, setClients] = useState(INITIAL_CLIENTS);
  const [name, setName] = useState('');
  const [sector, setSector] = useState('Government & Education');
  const [city, setCity] = useState('');

  const handleAddClient = (e) => {
    e.preventDefault();
    if (!name.trim() || !city.trim()) {
      adminToast.error('Enter client name and city.');
      return;
    }

    const entry = {
      id: `CLN-${String(clients.length + 1).padStart(2, '0')}`,
      name: name.trim(),
      sector,
      city: city.trim(),
    };
    setClients((prev) => [entry, ...prev]);
    setName('');
    setCity('');
    showSuccessAlert('Client Added', `${entry.name} added to studio partners.`);
  };

  const handleDelete = async (client) => {
    const confirmed = await showConfirmAlert({
      title: `Remove ${client.name}?`,
      text: 'This partner entry will be removed from the roster.',
      confirmText: 'Remove',
    });
    if (!confirmed) return;

    setClients((prev) => prev.filter((item) => item.id !== client.id));
    adminToast.success(`${client.name} removed.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Partners & Patrons"
        title="Clientele Directory"
        description="Manage government authorities, PSUs, educational institutions, banking, and private corporate partners."
        icon={Users}
      />

      <form
        onSubmit={handleAddClient}
        className="grid grid-cols-1 gap-3 rounded-xl border border-[#E2DFD7] bg-white p-5 md:grid-cols-4"
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Client or organization name"
          className="rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
        />
        <select
          value={sector}
          onChange={(e) => setSector(e.target.value)}
          className="rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
        >
          <option value="Government & Education">Government & Education</option>
          <option value="Government Authority">Government Authority</option>
          <option value="Institutional">Institutional</option>
          <option value="Banking & PSU">Banking & PSU</option>
          <option value="Corporate Real Estate">Corporate Real Estate</option>
          <option value="Hospitality">Hospitality</option>
        </select>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City / Region"
          className="rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B0F17] px-4 py-2.5 text-xs font-medium tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#B4834E]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Partner</span>
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {clients.map((client) => (
          <div
            key={client.id}
            className="flex flex-col justify-between rounded-xl border border-[#E2DFD7] bg-white p-5 transition-all hover:border-[#B4834E]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#8E6234] uppercase">
                  {client.sector}
                </span>
                <Building className="h-4 w-4 text-[#8E6234]" />
              </div>
              <h3 className="mt-2.5 text-base font-semibold text-[#0B0F17]">{client.name}</h3>
              <p className="mt-1 text-xs text-[#5A606D]">{client.city}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#EFECE4] pt-3.5">
              <span className="text-[11px] font-medium text-[#5A606D]">{client.id}</span>
              <button
                type="button"
                onClick={() => handleDelete(client)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E2DFD7] px-2.5 py-1.5 text-xs font-medium text-red-600 hover:border-red-300 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
