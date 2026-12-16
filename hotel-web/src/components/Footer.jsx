import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300">
      <div className="max-w-[1400px] mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white grid place-items-center font-black text-lg">F</span>
              <span className="font-extrabold text-2xl text-white">Find<span className="text-indigo-400">MyStay</span></span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Discover and book premium hotels worldwide. Your perfect stay is just a click away.
            </p>
            <div className="flex gap-3 mt-5">
              {['𝕏', 'f', 'in', '▶'].map((s, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-indigo-600 grid place-items-center text-sm transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Explore', links: ['All Hotels', 'Top Rated', 'Luxury', 'Budget'] },
            { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Blog'] },
            { title: 'Support', links: ['Help Center', 'Contact', 'Privacy', 'Terms'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">© 2026 Find My Stay. All rights reserved.</p>
          <div className="flex gap-2 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 md:w-64 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:border-indigo-500 outline-none"
            />
            <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-bold hover:shadow-lg hover:shadow-indigo-500/30 transition">
              Join
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}