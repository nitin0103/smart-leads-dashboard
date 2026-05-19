import api from './axios';
import { AuthResponse, LeadsResponse, Lead, LeadFormData, LeadFilters } from '../types';

export const authAPI = {
  register: (data: { name: string; email: string; password: string; role?: string }) =>
    api.post<AuthResponse>('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export const leadsAPI = {
  getLeads: (filters: Partial<LeadFilters>) =>
    api.get<LeadsResponse>('/leads', { params: filters }),
  getLead: (id: string) => api.get<{ success: boolean; data: Lead }>(`/leads/${id}`),
  createLead: (data: LeadFormData) => api.post<{ success: boolean; data: Lead }>('/leads', data),
  updateLead: (id: string, data: Partial<LeadFormData>) =>
    api.put<{ success: boolean; data: Lead }>(`/leads/${id}`, data),
  deleteLead: (id: string) => api.delete(`/leads/${id}`),
  exportCSV: () =>
    api.get('/leads/export/csv', { responseType: 'blob' }),
};