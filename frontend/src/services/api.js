import axios from 'axios';
import { getApiBaseUrl, getLegacyApiBaseUrl, appPath } from '../config/env';

const getPhpApi = () => getApiBaseUrl();

const API = axios.create({
  baseURL: getLegacyApiBaseUrl(),
  headers: { 'Content-Type': 'application/json' }
});

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = appPath('/muktifarm/admin/login');
    }
    return Promise.reject(err);
  }
);

const phpAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const authAPI = {
  login: (data) =>
    axios.post(`${getPhpApi()}/auth.php`, {
      email: data.email,
      password: data.password,
    }, {
      headers: { 'Content-Type': 'application/json' },
    }),
  me: () =>
    axios.get(`${getPhpApi()}/auth.php`, {
      headers: phpAuthHeaders(),
    }),
};

export const dashboardAPI = {
  get: () =>
    axios.get(`${getPhpApi()}/dashboard.php`, {
      headers: phpAuthHeaders(),
    }),
};

export const animalsAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/animals.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/animals.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/animals.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/animals.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/animals.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return axios.post(`${getPhpApi()}/upload-animal-image.php`, formData, {
      headers: phpAuthHeaders(),
    });
  },
};

export const milkAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/dailymilk.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/dailymilk.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/dailymilk.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/dailymilk.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/dailymilk.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const heatAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/heat.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/heat.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/heat.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/heat.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/heat.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const stockAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/stock.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  listItems: () =>
    axios.get(`${getPhpApi()}/stock.php`, {
      params: { items: 1 },
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/stock.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/stock.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/stock.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/stock.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const catalogueAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/catalogue.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/catalogue.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/catalogue.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/catalogue.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/catalogue.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const feedAPI = {
  list: (params) => API.get('feed', { params }),
  create: (data) => API.post('feed', data),
  update: (id, data) => API.put(`feed/${id}`, data),
  delete: (id) => API.delete(`feed/${id}`),
  inventory: () => API.get('feed/inventory'),
  addStock: (data) => API.post('feed/inventory', data)
};

export const dailyFoodAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/dailyfood.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  listItems: () =>
    axios.get(`${getPhpApi()}/dailyfood.php`, {
      params: { items: 1 },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/dailyfood.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/dailyfood.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
};

export const purchaseAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/purchase.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/purchase.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/purchase.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/purchase.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/purchase.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const vaccinationAPI = {
  list: (params) => API.get('vaccinations', { params }),
  create: (data) => API.post('vaccinations', data),
  update: (id, data) => API.put(`vaccinations/${id}`, data),
  delete: (id) => API.delete(`vaccinations/${id}`),
  upcoming: () => API.get('vaccinations/upcoming')
};

export const breedingAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/breeding.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/breeding.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/breeding.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/breeding.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/breeding.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const calvedAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/calved.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/calved.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/calved.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/calved.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/calved.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const pregnancyAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/pregnancy.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/pregnancy.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/pregnancy.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/pregnancy.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/pregnancy.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const healthAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/health.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/health.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/health.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/health.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/health.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const expensesAPI = {
  list: (params) => API.get('expenses', { params }),
  create: (data) => API.post('expenses', data),
  summary: (params) => API.get('expenses/summary', { params })
};

export const reportsAPI = {
  milk: (params) => API.get('reports/milk', { params }),
  expenses: (params) => API.get('reports/expenses', { params })
};

export const salesAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/sales.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  products: () =>
    axios.get(`${getPhpApi()}/sales.php`, {
      params: { products: 1 },
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/sales.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/sales.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/sales.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/sales.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
};

export const buyersAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/buyers.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/buyers.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/buyers.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/buyers.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/buyers.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const vendorsAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/vendors.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/vendors.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/vendors.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/vendors.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/vendors.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const doctorsAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/doctors.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/doctors.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/doctors.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/doctors.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/doctors.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const livestockAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/livestock.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/livestock.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/livestock.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/livestock.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/livestock.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const itemsAPI = {
  list: (params) =>
    axios.get(`${getPhpApi()}/items.php`, {
      params,
      headers: phpAuthHeaders(),
    }),
  get: (id) =>
    axios.get(`${getPhpApi()}/items.php`, {
      params: { id },
      headers: phpAuthHeaders(),
    }),
  create: (data) =>
    axios.post(`${getPhpApi()}/items.php`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  update: (id, data) =>
    axios.put(`${getPhpApi()}/items.php?id=${id}`, data, {
      headers: { 'Content-Type': 'application/json', ...phpAuthHeaders() },
    }),
  delete: (id) =>
    axios.delete(`${getPhpApi()}/items.php?id=${id}`, {
      headers: phpAuthHeaders(),
    }),
};

export const employeesAPI = {
  list: () => API.get('employees'),
  create: (data) => API.post('employees', data)
};

export const notificationsAPI = {
  list: () => API.get('notifications'),
  markRead: (data) => API.post('notifications/read', data)
};

export const enquiriesAPI = {
  list: () => fetch(`${getPhpApi()}/enquiries-list.php?action=list`).then((r) => r.json()),
  delete: (id) => fetch(`${getPhpApi()}/enquiries-list.php?action=delete&id=${id}`, { method: 'DELETE' }).then((r) => r.json()),
  markRead: (id) =>
    fetch(`${getPhpApi()}/enquiries-list.php?action=mark_read`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    }).then((r) => r.json()),
};

export const contactMessagesAPI = {
  list: () => fetch(`${getPhpApi()}/messages-list.php?action=list`).then((r) => r.json()),
  delete: (id) => fetch(`${getPhpApi()}/messages-list.php?action=delete&id=${id}`, { method: 'DELETE' }).then((r) => r.json()),
  markRead: (id) =>
    fetch(`${getPhpApi()}/messages-list.php?action=mark_read`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    }).then((r) => r.json()),
};

export default API;
