export default function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <div className="flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl">
        <span className="w-6 h-6 rounded-full bg-emerald-500 grid place-items-center text-xs">✓</span>
        <span className="text-sm font-medium">{message}</span>
        <button onClick={onClose} className="ml-2 text-slate-400">✕</button>
      </div>
    </div>
  );
}