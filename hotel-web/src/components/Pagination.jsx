export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button disabled={page === 1} onClick={() => onChange(page - 1)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold disabled:opacity-40">Prev</button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
        <button key={p} onClick={() => onChange(p)} className={'w-10 h-10 rounded-xl text-sm font-bold ' + (p === page ? 'bg-indigo-600 text-white' : 'border border-slate-200')}>{p}</button>
      ))}
      <button disabled={page === totalPages} onClick={() => onChange(page + 1)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold disabled:opacity-40">Next</button>
    </div>
  );
}