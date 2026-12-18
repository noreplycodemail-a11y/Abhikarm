export default function PageHeader({ eyebrow, title, description, icon: Icon, actions }) {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2DFD7] bg-white p-5 md:flex-row md:items-center md:p-6">
      <div className="flex items-start gap-4">
        {Icon && (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B0F17] text-[#E6C59C]">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8E6234] uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[#0B0F17] md:text-2xl">{title}</h2>
          {description && <p className="mt-1 text-sm text-[#5A606D]">{description}</p>}
        </div>
      </div>

      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}
