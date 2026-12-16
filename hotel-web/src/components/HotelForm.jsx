import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addHotel, updateHotel } from '../store/hotelSlice';

const empty = { title: '', description: '', latitude: '', longitude: '', price: '', image: '' };

export default function HotelForm({ initial = empty, isEdit = false, id }) {
  const [form, setForm] = useState(initial);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(initial.image || '');
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => { setForm(initial); setPreview(initial.image || ''); }, [initial]);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title required';
    if (!form.description.trim()) e.description = 'Description required';
    if (!form.latitude) e.latitude = 'Latitude required';
    if (!form.longitude) e.longitude = 'Longitude required';
    if (!form.price || +form.price <= 0) e.price = 'Price must be > 0';
    if (!isEdit && !imageFile) e.image = 'Image required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = { ...form, price: +form.price, latitude: +form.latitude, longitude: +form.longitude, imageFile, id: id ? +id : undefined };
    if (isEdit) await dispatch(updateHotel(payload));
    else await dispatch(addHotel(payload));
    navigate('/');
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <div>
        <label className="block text-sm font-semibold mb-1.5">Hotel Image</label>
        <div className="flex items-start gap-4">
          <label className="cursor-pointer px-5 py-3 rounded-xl border-2 border-dashed border-slate-300 text-sm font-semibold">
            📷 Upload Image
            <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
          </label>
          {preview && <img src={preview} alt="Preview" className="w-24 h-24 rounded-xl object-cover" />}
        </div>
        {errors.image && <p className="text-xs text-red-500 mt-1">{errors.image}</p>}
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1.5">Hotel Title</label>
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-200" />
        {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1.5">Description</label>
        <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-200" />
        {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1.5">Latitude</label>
          <input type="number" step="any" value={form.latitude} onChange={(e) => setForm({ ...form, latitude: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-200" />
          {errors.latitude && <p className="text-xs text-red-500 mt-1">{errors.latitude}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Longitude</label>
          <input type="number" step="any" value={form.longitude} onChange={(e) => setForm({ ...form, longitude: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-200" />
          {errors.longitude && <p className="text-xs text-red-500 mt-1">{errors.longitude}</p>}
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1.5">Price (₹)</label>
        <input type="number" min="1" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-200" />
        {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
      </div>
      <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold">
        {isEdit ? 'Update Hotel' : 'Create Hotel'}
      </button>
    </form>
  );
}