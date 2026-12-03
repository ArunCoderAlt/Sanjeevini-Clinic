import api from './api';
import { normalizeGalleryCategory } from '../utils/helpers';

export const getGallery = (category, params = {}) => {
  const query = { ...params };
  if (category) {
    const normalized = normalizeGalleryCategory(category);
    if (normalized !== 'all') {
      query.category = normalized;
    }
  }
  return api.get('/gallery', { params: query });
};
export const createGalleryItem = (data) => api.post('/gallery', data);
export const updateGalleryItem = (id, data) => api.put(`/gallery/${id}`, data);
export const deleteGalleryItem = (id) => api.delete(`/gallery/${id}`);
