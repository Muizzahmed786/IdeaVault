import api from './api';

export const getIdeasApi = async (params = {}) => {
  const response = await api.get('/ideas', { params });
  return response.data;
};

export const getIdeaByIdApi = async (id) => {
  const response = await api.get(`/ideas/${id}`);
  return response.data;
};

export const createIdeaApi = async (ideaData) => {
  const response = await api.post('/ideas', ideaData);
  return response.data;
};

export const updateIdeaApi = async (id, ideaData) => {
  const response = await api.put(`/ideas/${id}`, ideaData);
  return response.data;
};

export const deleteIdeaApi = async (id) => {
  const response = await api.delete(`/ideas/${id}`);
  return response.data;
};
