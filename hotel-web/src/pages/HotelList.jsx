import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet-async';
import { fetchHotels, deleteHotel, clearToast } from '../store/hotelSlice';
import HotelCard from '../components/HotelCard';
import Pagination from '../components/Pagination';
import Toast from '../components/Toast';

export default function HotelList() {
  const dispatch = useDispatch();
  const { list, total, loading, toast } = useSelector(s => s.hotels);
  const [title, setTitle] = useState('');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(25000);
  const [sort, setSort] = useState('recommended');
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const limit = 6;

  useEffect(() => {
    dispatch(fetchHotels({ title, minPrice, maxPrice, sort, page, limit }));
  }, [title, minPrice, maxPrice, sort, page, dispatch]);

  useEffect(() => {
    if (toast) { const t = setTimeout(() => dispatch(clearToast()), 3000); return () => clearTimeout(t); }
  }, [toast, dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Delete this hotel?')) dispatch(deleteHotel(id));
  };

  const resetFilters = () => {
    setTitle(''); setMinPrice(0); setMaxPrice(25000); setPage(1);
  };

  return (
    <>
      <Helmet>
        <title>Find My Stay — Discover Premium Hotels</title>
        <meta name="description" content="Find and book luxury hotels worldwide." />
      </Helmet>

      <div className="max-w-[1400px] mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="text-sm text-slate-400 mb-5 flex items-center gap-2">
          <span className="hover:text-indigo-600 cursor-pointer">Home</span> / 
          <span className="hover:text-indigo-600 cursor-pointer">Hotels</span> / 
          <span className="text-slate-700 font-semibold">Explore</span>
        </div>

        <div className="flex gap-6">
          {/* ===== SIDEBAR ===== */}
          <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-72 bg-white lg:bg-transparent transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:block`}>
            <div className="h-full overflow-y-auto lg:overflow-visible p-4 lg:p-0">
              <div className="lg:sticky lg:top-24 space-y-5">
                {/* Mobile close */}
                <div className="flex justify-between items-center lg:hidden">
                  <span className="font-bold text-lg">Filters</span>
                  <button onClick={() => setSidebarOpen(false)} className="w-8 h-8 rounded-full bg-slate-100">✕</button>
                </div>

                {/* Search filter */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 mb-3">Search</h3>
                  <input
                    value={title}
                    onChange={(e) => { setTitle(e.target.value); setPage(1); }}
                    placeholder="Hotel title..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm transition"
                  />
                </div>

                {/* Price filter */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 mb-3">Price Range</h3>
                  
                  <div className="flex items-center justify-between text-sm font-bold mb-3">
                    <span className="text-indigo-600">₹{minPrice.toLocaleString()}</span>
                    <span className="text-slate-400">—</span>
                    <span className="text-indigo-600">₹{maxPrice.toLocaleString()}</span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-500">Min</label>
                      <input
                        type="range" min="0" max="25000" step="500" value={minPrice}
                        onChange={(e) => { setMinPrice(+e.target.value); setPage(1); }}
                        className="w-full accent-indigo-600 mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-500">Max</label>
                      <input
                        type="range" min="0" max="25000" step="500" value={maxPrice}
                        onChange={(e) => { setMaxPrice(+e.target.value); setPage(1); }}
                        className="w-full accent-indigo-600 mt-1"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <input type="number" value={minPrice} onChange={(e) => setMinPrice(+e.target.value)}
                      className="w-1/2 px-2 py-1.5 rounded-lg border border-slate-200 text-sm" />
                    <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)}
                      className="w-1/2 px-2 py-1.5 rounded-lg border border-slate-200 text-sm" />
                  </div>
                </div>

                {/* Sort */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 mb-3">Sort By</h3>
                  <select value={sort} onChange={(e) => setSort(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 outline-none text-sm font-medium">
                    <option value="recommended">Recommended</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                  </select>
                </div>

                {/* Reset */}
                <button onClick={resetFilters}
                  className="w-full py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">
                  Reset Filters
                </button>
              </div>
            </div>
          </aside>

          {/* Mobile overlay */}
          {sidebarOpen && (
            <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 lg:hidden" />
          )}

          {/* ===== MAIN CONTENT ===== */}
          <main className="flex-1 min-w-0">
            {/* Results header */}
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <button onClick={() => setSidebarOpen(true)} className="lg:hidden px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-white">
                  ⚙ Filters
                </button>
                <p className="text-sm text-slate-500">
                  <span className="font-bold text-slate-900 text-base">{total}</span> properties found
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 hidden sm:block">Sort:</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none focus:border-indigo-400">
                  <option value="recommended">Best match</option>
                  <option value="low">Price ↑</option>
                  <option value="high">Price ↓</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-slate-200 h-80 animate-pulse" />
                ))}
              </div>
            ) : list.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-2xl border border-slate-200">
                <p className="text-6xl mb-4">🏨</p>
                <p className="text-slate-500 font-medium mb-4">No hotels match your filters</p>
                <button onClick={resetFilters} className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold">
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {list.map(h => <HotelCard key={h.id} hotel={h} onDelete={handleDelete} />)}
              </div>
            )}

            <Pagination page={page} totalPages={Math.ceil(total / limit)} onChange={setPage} />
          </main>
        </div>
      </div>

      <Toast message={toast} onClose={() => dispatch(clearToast())} />
    </>
  );
}