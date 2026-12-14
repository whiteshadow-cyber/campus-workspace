// PageHeading: the title block at the top of each page.
// Props: title (text), description (text), children (optional buttons shown on the right).
export default function PageHeading({ title, description, children }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-slate-600 sm:text-base">{description}</p>}
      </div>
      {/* Optional action buttons passed as children. */}
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}
