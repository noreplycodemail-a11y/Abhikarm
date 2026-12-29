import { useState } from 'react';
import { Images, Plus, Trash2 } from 'lucide-react';
import PageHeader from '../Components/PageHeader';
import { adminToast, showConfirmAlert, showSuccessAlert } from '../utils/alerts';

const INITIAL_PLATES = [
  { id: 'PLT-01', title: 'United Orchid Towers Elevation', sector: 'Residential', format: 'WebP' },
  { id: 'PLT-02', title: 'Composite School Courtyard', sector: 'Institute', format: 'WebP' },
  { id: 'PLT-03', title: 'Hotel Cheers Royale Facade', sector: 'Hospitality', format: 'WebP' },
  { id: 'PLT-04', title: 'CSJM Auditorium Exterior', sector: 'Government Projects', format: 'WebP' },
  { id: 'PLT-05', title: 'Sarojini Nagar Banquet Hall', sector: 'Interiors', format: 'WebP' },
  { id: 'PLT-06', title: 'Veterinary Shatabdi Hospital', sector: 'Health', format: 'WebP' },
];

export default function Gallery() {
  const [plates, setPlates] = useState(INITIAL_PLATES);
  const [filterSector, setFilterSector] = useState('All');

  const sectors = ['All', 'Residential', 'Institute', 'Hospitality', 'Government Projects', 'Interiors', 'Health'];

  const visiblePlates =
    filterSector === 'All'
      ? plates
      : plates.filter((plate) => plate.sector === filterSector);

  const handleAddPlate = () => {
    const nextId = `PLT-${String(plates.length + 1).padStart(2, '0')}`;
    const newPlate = {
      id: nextId,
      title: `Architectural Plate ${plates.length + 1}`,
      sector: filterSector === 'All' ? 'Residential' : filterSector,
      format: 'WebP',
    };
    setPlates((prev) => [newPlate, ...prev]);
    showSuccessAlert('Gallery Plate Queued', `${newPlate.title} added to visual archive.`);
  };

  const handleRemovePlate = async (plate) => {
    const confirmed = await showConfirmAlert({
      title: `Remove ${plate.title}?`,
      text: 'This plate will be removed from the gallery archive.',
      confirmText: 'Remove',
    });
    if (!confirmed) return;

    setPlates((prev) => prev.filter((item) => item.id !== plate.id));
    adminToast.success(`${plate.id} removed from gallery.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Visual Archive"
        title="Gallery Plates"
        description="Organize high-resolution WebP photography plates and lightbox collections."
        icon={Images}
        actions={
          <button
            type="button"
            onClick={handleAddPlate}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B0F17] px-4 py-2.5 text-xs font-medium tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#B4834E]"
          >
            <Plus className="h-4 w-4" />
            <span>Add Plate</span>
          </button>
        }
      />

      <div className="flex flex-wrap gap-2 rounded-xl border border-[#E2DFD7] bg-white p-4">
        {sectors.map((sector) => (
          <button
            key={sector}
            type="button"
            onClick={() => setFilterSector(sector)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
              filterSector === sector
                ? 'bg-[#B4834E] text-white'
                : 'border border-[#E2DFD7] bg-[#FAF8F4] text-[#5A606D] hover:border-[#B4834E] hover:text-[#0B0F17]'
            }`}
          >
            {sector}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visiblePlates.map((plate) => (
          <div
            key={plate.id}
            className="flex flex-col justify-between rounded-xl border border-[#E2DFD7] bg-white p-5 transition-all hover:border-[#B4834E]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#8E6234] uppercase">
                  {plate.id} · {plate.sector}
                </span>
                <span className="rounded bg-[#FAF8F4] px-2 py-0.5 text-[10px] font-semibold text-[#5A606D] ring-1 ring-[#E2DFD7]">
                  {plate.format}
                </span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-[#0B0F17]">{plate.title}</h3>
              <p className="mt-1 text-xs text-[#5A606D]">
                Optimized studio plate ready for gallery lightbox preview.
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#EFECE4] pt-3.5">
              <span className="text-xs text-[#5A606D]">Lightbox Ready</span>
              <button
                type="button"
                onClick={() => handleRemovePlate(plate)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD7] px-2.5 py-1.5 text-xs font-medium text-red-600 hover:border-red-300 hover:bg-red-50"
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
