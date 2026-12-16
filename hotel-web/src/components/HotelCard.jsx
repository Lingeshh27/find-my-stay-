import { Link } from 'react-router-dom';

export default function HotelCard({ hotel, onDelete }) {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <Link to={`/hotel/${hotel.id}`} className="relative block aspect-[16/11] overflow-hidden bg-slate-100">
        <img
          src={hotel.image}
          alt={hotel.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          onError={(e) => { e.target.src = 'https://placehold.co/800x550/e2e8f0/94a3b8?text=Hotel'; }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Price badge */}
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-lg">
          <span className="font-extrabold text-indigo-600 text-sm">₹{hotel.price.toLocaleString()}</span>
          <span className="text-slate-400 text-[10px] font-semibold">/night</span>
        </div>

        {/* Rating badge */}
        <div className="absolute top-3 left-3 bg-amber-400 text-amber-950 px-2.5 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 shadow-lg">
          ★ 4.{Math.floor(Math.random() * 9) + 1}
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-lg text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition">
            {hotel.title}
          </h3>
        </div>
        
        <p className="mt-2 text-sm text-slate-500 line-clamp-2 flex-1 leading-relaxed">
          {hotel.description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-3 mt-3 text-xs text-slate-400">
          <span>📍 {hotel.latitude?.toFixed(2)}, {hotel.longitude?.toFixed(2)}</span>
          <span className="text-emerald-600 font-semibold">● Available</span>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2">
          <Link
            to={`/hotel/${hotel.id}`}
            className="flex-1 text-center py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-bold hover:shadow-lg hover:shadow-indigo-500/30 transition-all active:scale-95"
          >
            View Details
          </Link>
          <Link
            to={`/edit/${hotel.id}`}
            className="w-10 h-10 grid place-items-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-indigo-300 transition text-sm"
            title="Edit"
          >
            ✏️
          </Link>
          <button
            onClick={() => onDelete(hotel.id)}
            className="w-10 h-10 grid place-items-center rounded-xl border border-slate-200 text-red-500 hover:bg-red-50 hover:border-red-300 transition text-sm"
            title="Delete"
          >
            🗑
          </button>
        </div>
      </div>
    </article>
  );
}