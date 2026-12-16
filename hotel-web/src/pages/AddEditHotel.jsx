import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Helmet } from 'react-helmet-async';
import HotelForm from '../components/HotelForm';

export default function AddEditHotel({ isEdit }) {
  const { id } = useParams();
  const hotel = useSelector(s => s.hotels.list.find(h => String(h.id) === id));
  const navigate = useNavigate();
  return (
    <>
      <Helmet><title>{isEdit ? 'Edit' : 'Add'} Hotel — Find My Stay</title></Helmet>
      <section className="max-w-2xl mx-auto px-4 py-10">
        <button onClick={() => navigate(-1)} className="text-sm font-semibold text-indigo-600 mb-4">← Back</button>
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8">
          <h1 className="text-2xl font-extrabold mb-6">{isEdit ? 'Edit Hotel' : 'Add New Hotel'}</h1>
          <HotelForm initial={hotel} isEdit={isEdit} id={id ? +id : undefined} />
        </div>
      </section>
    </>
  );
}