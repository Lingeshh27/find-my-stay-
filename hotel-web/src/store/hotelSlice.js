import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API = '/api/hotels';

export const fetchHotels = createAsyncThunk('hotels/fetch', async (params) => {
  const query = new URLSearchParams();
  if (params.title) query.append('title', params.title);
  if (params.minPrice) query.append('minPrice', params.minPrice);
  if (params.maxPrice) query.append('maxPrice', params.maxPrice);
  if (params.sort) query.append('sort', params.sort);
  query.append('page', params.page);
  query.append('limit', params.limit);
  const res = await fetch(`${API}?${query}`);
  if (!res.ok) throw new Error('Failed to fetch hotels');
  return res.json();
});

export const addHotel = createAsyncThunk('hotels/add', async (hotel) => {
  const formData = new FormData();
  formData.append('title', hotel.title);
  formData.append('description', hotel.description);
  formData.append('latitude', hotel.latitude);
  formData.append('longitude', hotel.longitude);
  formData.append('price', hotel.price);
  formData.append('image', hotel.imageFile);
  const res = await fetch(API, { method: 'POST', body: formData });
  if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed'); }
  return res.json();
});

export const updateHotel = createAsyncThunk('hotels/update', async (hotel) => {
  const formData = new FormData();
  formData.append('title', hotel.title);
  formData.append('description', hotel.description);
  formData.append('latitude', hotel.latitude);
  formData.append('longitude', hotel.longitude);
  formData.append('price', hotel.price);
  if (hotel.imageFile) formData.append('image', hotel.imageFile);
  const res = await fetch(`${API}/${hotel.id}`, { method: 'PUT', body: formData });
  if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed'); }
  return res.json();
});

export const deleteHotel = createAsyncThunk('hotels/delete', async (id) => {
  const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete');
  return id;
});

const hotelSlice = createSlice({
  name: 'hotels',
  initialState: { list: [], total: 0, loading: false, toast: null },
  reducers: { clearToast: (s) => { s.toast = null; } },
  extraReducers: (b) => {
    b.addCase(fetchHotels.pending, (s) => { s.loading = true; })
     .addCase(fetchHotels.fulfilled, (s, a) => { s.loading = false; s.list = a.payload.data; s.total = a.payload.total; })
     .addCase(fetchHotels.rejected, (s) => { s.loading = false; })
     .addCase(addHotel.fulfilled, (s, a) => { s.list.unshift(a.payload); s.total += 1; s.toast = 'Hotel added!'; })
     .addCase(addHotel.rejected, (s, a) => { s.toast = a.error.message; })
     .addCase(updateHotel.fulfilled, (s, a) => {
        const i = s.list.findIndex(h => h.id === a.payload.id);
        if (i > -1) s.list[i] = a.payload;
        s.toast = 'Hotel updated!';
     })
     .addCase(updateHotel.rejected, (s, a) => { s.toast = a.error.message; })
     .addCase(deleteHotel.fulfilled, (s, a) => {
        s.list = s.list.filter(h => h.id !== a.payload);
        s.total -= 1;
        s.toast = 'Hotel deleted!';
     })
     .addCase(deleteHotel.rejected, (s, a) => { s.toast = a.error.message; });
  },
});

export const { clearToast } = hotelSlice.actions;
export default hotelSlice.reducer;