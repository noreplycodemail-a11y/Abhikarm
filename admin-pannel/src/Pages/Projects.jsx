import { useMemo, useState } from 'react';
import { Building2, MapPin, Plus, Search, Trash2 } from 'lucide-react';
import PageHeader from '../Components/PageHeader';
import { adminToast, showConfirmAlert, showSuccessAlert } from '../utils/alerts';

const CATEGORIES = [
  'All',
  'Institute',
  'Government Projects',
  'Residential',
  'Hospitality',
  'Commercial',
  'Interiors',
  'Health',
];

const INITIAL_PROJECTS = [
  {
    id: 'PRJ-01',
    title: 'Kendriya Vidyalaya Campus',
    category: 'Institute',
    location: 'Lucknow, U.P.',
    year: '2025',
    status: 'Published',
  },
  {
    id: 'PRJ-02',
    title: 'CSJM University Community Centre',
    category: 'Government Projects',
    location: 'Kanpur, U.P.',
    year: '2025',
    status: 'Published',
  },
  {
    id: 'PRJ-03',
    title: 'United Orchid Heights',
    category: 'Residential',
    location: 'Lucknow, U.P.',
    year: '2026',
    status: 'Published',
  },
  {
    id: 'PRJ-04',
    title: 'Hotel Cheers Royale',
    category: 'Hospitality',
    location: 'Bareilly, U.P.',
    year: '2025',
    status: 'Published',
  },
  {
    id: 'PRJ-05',
    title: 'Kirani Ata Hospital',
    category: 'Health',
    location: 'Uttar Pradesh',
    year: '2024',
    status: 'Published',
  },
  {
    id: 'PRJ-06',
    title: 'The Kinder Closet Showroom',
    category: 'Commercial',
    location: 'Lucknow, U.P.',
    year: '2025',
    status: 'Draft',
  },
];

export default function Projects() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Residential',
    location: '',
    year: '2026',
  });

  const filteredProjects = useMemo(() => {
    return projects.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [projects, activeCategory, searchQuery]);

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.location.trim()) {
      adminToast.error('Please enter project title and location.');
      return;
    }

    const nextId = `PRJ-${String(projects.length + 1).padStart(2, '0')}`;
    const created = {
      id: nextId,
      title: formData.title.trim(),
      category: formData.category,
      location: formData.location.trim(),
      year: formData.year.trim() || '2026',
      status: 'Published',
    };

    setProjects((prev) => [created, ...prev]);
    setFormData({ title: '', category: 'Residential', location: '', year: '2026' });
    setShowForm(false);
    showSuccessAlert('Project Added', `${created.title} has been added to the portfolio list.`);
  };

  const handleToggleStatus = (id) => {
    setProjects((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'Published' ? 'Draft' : 'Published' }
          : item
      )
    );
    adminToast.success('Project visibility updated.');
  };

  const handleDelete = async (project) => {
    const confirmed = await showConfirmAlert({
      title: `Delete ${project.title}?`,
      text: 'This removes the project entry from the admin workspace.',
      confirmText: 'Yes, Delete',
    });
    if (!confirmed) return;

    setProjects((prev) => prev.filter((item) => item.id !== project.id));
    adminToast.success(`${project.title} deleted.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Portfolio Archive"
        title="Projects Management"
        description="Manage commissions across Institute, Government, Residential, Health, Interiors, and Commercial disciplines."
        icon={Building2}
        actions={
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B0F17] px-4 py-2.5 text-xs font-medium tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#B4834E]"
          >
            <Plus className="h-4 w-4" />
            <span>{showForm ? 'Close Form' : 'Add Project'}</span>
          </button>
        }
      />

      {showForm && (
        <form
          onSubmit={handleAddProject}
          className="grid grid-cols-1 gap-4 rounded-xl border border-[#E2DFD7] bg-white p-5 md:grid-cols-4"
        >
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
            placeholder="Project title"
            className="rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
          />
          <select
            value={formData.category}
            onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value }))}
            className="rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
          >
            {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData((p) => ({ ...p, location: e.target.value }))}
            placeholder="Location (e.g. Lucknow, U.P.)"
            className="rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
          />
          <div className="flex gap-2">
            <input
              type="text"
              value={formData.year}
              onChange={(e) => setFormData((p) => ({ ...p, year: e.target.value }))}
              placeholder="Year"
              className="w-24 rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3 py-2.5 text-sm outline-none focus:border-[#B4834E]"
            />
            <button
              type="submit"
              className="flex-1 rounded-lg bg-[#B4834E] px-4 py-2.5 text-xs font-semibold tracking-[0.08em] text-white uppercase hover:bg-[#8E6234]"
            >
              Save
            </button>
          </div>
        </form>
      )}

      {/* Filters & Search */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2DFD7] bg-white p-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-[#B4834E] text-white'
                  : 'border border-[#E2DFD7] bg-[#FAF8F4] text-[#5A606D] hover:border-[#B4834E] hover:text-[#0B0F17]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5A606D]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] py-2 pr-3 pl-9 text-sm outline-none focus:border-[#B4834E]"
          />
        </div>
      </div>

      {/* Projects Table */}
      <div className="overflow-hidden rounded-xl border border-[#E2DFD7] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF8F4] text-[11px] tracking-[0.08em] text-[#5A606D] uppercase">
              <tr>
                <th className="px-5 py-3.5 font-medium">ID</th>
                <th className="px-5 py-3.5 font-medium">Project</th>
                <th className="px-5 py-3.5 font-medium">Discipline</th>
                <th className="px-5 py-3.5 font-medium">Location</th>
                <th className="px-5 py-3.5 font-medium">Year</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
                <th className="px-5 py-3.5 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE4]">
              {filteredProjects.map((project) => (
                <tr key={project.id} className="hover:bg-[#FAF8F4]/70">
                  <td className="px-5 py-3.5 text-xs font-semibold text-[#8E6234]">
                    {project.id}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-[#0B0F17]">{project.title}</td>
                  <td className="px-5 py-3.5 text-xs text-[#2E3440]">{project.category}</td>
                  <td className="px-5 py-3.5 text-xs text-[#5A606D]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#8E6234]" />
                      {project.location}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[#5A606D]">{project.year}</td>
                  <td className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(project.id)}
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        project.status === 'Published'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-[#8E6234]'
                      }`}
                    >
                      {project.status}
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(project)}
                      title="Delete project"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2DFD7] text-red-600 hover:border-red-300 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProjects.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-sm text-[#5A606D]">
                    No projects match the current filter.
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
