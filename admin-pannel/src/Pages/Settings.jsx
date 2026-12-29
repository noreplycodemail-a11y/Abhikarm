import { useState } from 'react';
import { Save, Settings as SettingsIcon } from 'lucide-react';
import PageHeader from '../Components/PageHeader';
import { adminToast, showSuccessAlert } from '../utils/alerts';

export default function Settings() {
  const [studio, setStudio] = useState({
    studioName: 'ABHIKARM — The Architect Studio',
    email: 'abhikarms@gmail.com',
    phone: '+91 94150 00000',
    address: 'Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh',
    mapsUrl: 'https://maps.app.goo.gl/SEqJisnhuKmAp8FL9',
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (!studio.studioName.trim() || !studio.email.trim()) {
      adminToast.error('Studio name and email cannot be empty.');
      return;
    }

    adminToast.success('Studio settings saved.');
    showSuccessAlert(
      'Settings Updated',
      'Studio contact profile and location details have been updated.'
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="System Configuration"
        title="Studio Settings"
        description="Configure studio identity, office location details, contact links, and admin preferences."
        icon={SettingsIcon}
      />

      <form
        onSubmit={handleSave}
        className="rounded-xl border border-[#E2DFD7] bg-white p-6 md:p-7"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-[0.08em] text-[#0B0F17] uppercase">
              Studio Name
            </label>
            <input
              type="text"
              value={studio.studioName}
              onChange={(e) => setStudio((p) => ({ ...p, studioName: e.target.value }))}
              className="w-full rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-[0.08em] text-[#0B0F17] uppercase">
              Official Email
            </label>
            <input
              type="email"
              value={studio.email}
              onChange={(e) => setStudio((p) => ({ ...p, email: e.target.value }))}
              className="w-full rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-[0.08em] text-[#0B0F17] uppercase">
              Phone Number
            </label>
            <input
              type="text"
              value={studio.phone}
              onChange={(e) => setStudio((p) => ({ ...p, phone: e.target.value }))}
              className="w-full rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-[0.08em] text-[#0B0F17] uppercase">
              Google Maps Link
            </label>
            <input
              type="url"
              value={studio.mapsUrl}
              onChange={(e) => setStudio((p) => ({ ...p, mapsUrl: e.target.value }))}
              className="w-full rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs font-semibold tracking-[0.08em] text-[#0B0F17] uppercase">
              Practice Address
            </label>
            <input
              type="text"
              value={studio.address}
              onChange={(e) => setStudio((p) => ({ ...p, address: e.target.value }))}
              className="w-full rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#EFECE4] pt-5">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B0F17] px-5 py-2.5 text-xs font-medium tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#B4834E]"
          >
            <Save className="h-4 w-4" />
            <span>Save Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
}
