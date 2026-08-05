import api from './api';

export const getRemindersApi = async (params = {}) => {
  const response = await api.get('/reminders', { params });
  return response.data;
};

export const createReminderApi = async (data) => {
  const response = await api.post('/reminders', data);
  return response.data;
};

export const snoozeReminderApi = async (id, data = {}) => {
  const response = await api.put(`/reminders/${id}/snooze`, data);
  return response.data;
};

export const completeReminderApi = async (id) => {
  const response = await api.put(`/reminders/${id}/complete`);
  return response.data;
};

export const deleteReminderApi = async (id) => {
  const response = await api.delete(`/reminders/${id}`);
  return response.data;
};
