import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function HotelDetail() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/hotels/${id}`)
      .then(res => res.json())
      .then(data => { setHotel(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-20 text-center">Loading...</div>;
  if (!hotel) return <div className="p-20 text-center"><Link to="/" className="text-indigo-600">Back</Link></div>;

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${hotel.longitude - 0.01}%2C${hotel.latitude - 0.01}%2C${hotel.longitude + 0.01}%2C${hotel.latitude + 0.01}&layer=mapnik&marker=${hotel.latitude}%2C${hotel.longitude}`;

  return (
    <>
      <Helmet><title>{hotel.title} — Find My Stay</title></Helmet>
      <section className="max-w-5xl mx-auto px-4 py-8">
        <Link to="/" className="text-sm font-semibold text-indigo-600">← Back</Link>
        <div className="mt-4 rounded-3xl overflow-hidden border border-slate-200">
          <img src={hotel.image} alt={hotel.title} className="w-full h-72 md:h-96 object-cover" />
        </div>
        <h1 className="text-3xl font-extrabold mt-6">{hotel.title}</h1>
        <p className="text-slate-500 mt-3">{hotel.description}</p>
        <p className="text-2xl font-extrabold text-indigo-700 mt-4">₹{Number(hotel.price).toLocaleString()} <span className="text-sm text-slate-400">/night</span></p>
        <div className="mt-8">
          <h2 className="font-bold text-lg mb-3">📍 Location</h2>
          <iframe title="Map" src={mapUrl} className="w-full h-72 rounded-2xl border border-slate-200" />
        </div>
      </section>
    </>
  );
}