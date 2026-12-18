import { useState } from 'react';
import { Calendar, FileText, Plus, Trash2 } from 'lucide-react';
import PageHeader from '../Components/PageHeader';
import { adminToast, showConfirmAlert, showSuccessAlert } from '../utils/alerts';

const INITIAL_BLOGS = [
  {
    id: 'BLG-01',
    title: 'Climate-Responsive Brick Facades in North India',
    category: 'Architecture',
    date: 'Dec 2026',
    status: 'Published',
  },
  {
    id: 'BLG-02',
    title: 'Designing Civic Campuses That Age With Dignity',
    category: 'Institutional',
    date: 'Nov 2026',
    status: 'Published',
  },
  {
    id: 'BLG-03',
    title: 'Vastu Proportions in Contemporary Urban Villas',
    category: 'Residential',
    date: 'Oct 2026',
    status: 'Published',
  },
  {
    id: 'BLG-04',
    title: 'Daylighting Strategies for Healthcare Architecture',
    category: 'Healthcare',
    date: 'Sep 2026',
    status: 'Draft',
  },
];

export default function Blogs() {
  const [blogs, setBlogs] = useState(INITIAL_BLOGS);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Architecture');

  const handleCreateBlog = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      adminToast.error('Enter an article title first.');
      return;
    }

    const created = {
      id: `BLG-${String(blogs.length + 1).padStart(2, '0')}`,
      title: title.trim(),
      category,
      date: 'Dec 2026',
      status: 'Published',
    };
    setBlogs((prev) => [created, ...prev]);
    setTitle('');
    showSuccessAlert('Article Published', `"${created.title}" is now listed in Journal Articles.`);
  };

  const handleToggleStatus = (id) => {
    setBlogs((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'Published' ? 'Draft' : 'Published' }
          : item
      )
    );
    adminToast.success('Journal status updated.');
  };

  const handleDelete = async (blog) => {
    const confirmed = await showConfirmAlert({
      title: 'Delete Article?',
      text: `Remove "${blog.title}" from journal entries?`,
      confirmText: 'Delete',
    });
    if (!confirmed) return;

    setBlogs((prev) => prev.filter((item) => item.id !== blog.id));
    adminToast.success('Journal article removed.');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Design Journal"
        title="Blogs & Editorial Notes"
        description="Publish architectural essays, studio notes, and project commentary."
        icon={FileText}
      />

      <form
        onSubmit={handleCreateBlog}
        className="flex flex-col gap-3 rounded-xl border border-[#E2DFD7] bg-white p-5 md:flex-row"
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New journal article title..."
          className="flex-1 rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-[#D8D3C8] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#B4834E]"
        >
          <option value="Architecture">Architecture</option>
          <option value="Institutional">Institutional</option>
          <option value="Residential">Residential</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Interiors">Interiors</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B0F17] px-5 py-2.5 text-xs font-medium tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#B4834E]"
        >
          <Plus className="h-4 w-4" />
          <span>Publish Note</span>
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="flex flex-col justify-between rounded-xl border border-[#E2DFD7] bg-white p-5 transition-all hover:border-[#B4834E]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#8E6234] uppercase">
                  {blog.category}
                </span>
                <button
                  type="button"
                  onClick={() => handleToggleStatus(blog.id)}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    blog.status === 'Published'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-[#8E6234]'
                  }`}
                >
                  {blog.status}
                </button>
              </div>
              <h3 className="mt-2.5 text-base font-semibold text-[#0B0F17]">{blog.title}</h3>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#EFECE4] pt-3.5 text-xs text-[#5A606D]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#8E6234]" />
                {blog.date}
              </span>
              <button
                type="button"
                onClick={() => handleDelete(blog)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E2DFD7] px-2.5 py-1.5 text-xs font-medium text-red-600 hover:border-red-300 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
