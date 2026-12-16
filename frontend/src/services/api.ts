import { getMockWeather, mockStore } from '../data/mockData';

const RAW_API_URL = (import.meta.env.VITE_API_URL as string | undefined) || '';
const API_BASE = RAW_API_URL ? `${RAW_API_URL.replace(/\/$/, '')}/api` : '/api';

function getAuthHeader(): Record<string, string> {
  const token = localStorage.getItem('krishi_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

class BackendUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'BackendUnavailableError';
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const headers = {
    'Content-Type': 'application/json',
    ...getAuthHeader(),
    ...(options.headers || {}),
  };

  let response: Response;
  try {
    response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new BackendUnavailableError('Network error reaching backend');
  }

  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');

  // If Vercel SPA rewrite served index.html or backend returned 5xx/404 without JSON API payload, use mock fallback
  if (!isJson || response.status === 404 || response.status >= 500) {
    throw new BackendUnavailableError(`Backend unavailable (${response.status})`);
  }

  if (!response.ok) {
    let errorDetail = 'Request failed';
    try {
      const errorJson = await response.json();
      errorDetail = errorJson.detail || errorJson.message || errorDetail;
    } catch {
      errorDetail = await response.text();
    }
    throw new Error(errorDetail);
  }

  return response.json();
}

async function withMockFallback<T>(apiCall: () => Promise<T>, fallback: () => T | Promise<T>): Promise<T> {
  try {
    return await apiCall();
  } catch (err) {
    if (err instanceof BackendUnavailableError) {
      return await fallback();
    }
    throw err;
  }
}

export const api = {
  // Auth & Profiles
  register: (data: any) =>
    withMockFallback(
      () => request<any>('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
      () => mockStore.register(data)
    ),
  login: (data: any) =>
    withMockFallback(
      () => request<any>('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
      () => mockStore.login(data.email)
    ),
  getMe: () =>
    withMockFallback(
      () => request<any>('/auth/me'),
      () => mockStore.getActiveUser()
    ),
  updateProfile: (data: any) =>
    withMockFallback(
      () => request<any>('/auth/profile', { method: 'PUT', body: JSON.stringify(data) }),
      () => mockStore.updateProfile(data)
    ),
  getProfiles: () =>
    withMockFallback(
      () => request<any[]>('/auth/profiles'),
      () => mockStore.getProfiles()
    ),
  createProfile: (data: any) =>
    withMockFallback(
      () => request<any>('/auth/profiles', { method: 'POST', body: JSON.stringify(data) }),
      () => mockStore.createProfile(data)
    ),
  switchProfile: (id: number) =>
    withMockFallback(
      () => request<any>(`/auth/profiles/${id}/switch`, { method: 'POST' }),
      () => mockStore.switchProfile(id)
    ),

  // Crops
  getCrops: () =>
    withMockFallback(
      () => request<any[]>('/crops'),
      () => mockStore.getCrops()
    ),
  addCrop: (data: any) =>
    withMockFallback(
      () => request<any>('/crops', { method: 'POST', body: JSON.stringify(data) }),
      () => mockStore.addCrop(data)
    ),
  updateCrop: (id: number, data: any) =>
    withMockFallback(
      () => request<any>(`/crops/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
      () => mockStore.getCrops().find((c) => c.id === id)
    ),
  deleteCrop: (id: number) =>
    withMockFallback(
      () => request<any>(`/crops/${id}`, { method: 'DELETE' }),
      () => mockStore.deleteCrop(id)
    ),

  // Disease Detection
  analyzeDisease: async (cropName: string, file: File): Promise<any> => {
    const formData = new FormData();
    formData.append('crop_name', cropName);
    formData.append('file', file);

    try {
      const response = await fetch(`${API_BASE}/disease/analyze`, {
        method: 'POST',
        headers: { ...getAuthHeader() },
        body: formData,
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json') || response.status === 404 || response.status >= 500) {
        return mockStore.analyzeDisease(cropName, file);
      }
      if (!response.ok) {
        const errorJson = await response.json().catch(() => ({ detail: 'Failed to analyze crop image' }));
        throw new Error(errorJson.detail || 'Analysis error');
      }
      return response.json();
    } catch (err) {
      if (err instanceof TypeError) {
        return mockStore.analyzeDisease(cropName, file);
      }
      throw err;
    }
  },
  getDiseaseHistory: () =>
    withMockFallback(
      () => request<any[]>('/disease/history'),
      () => mockStore.getDiseaseHistory()
    ),

  // Pesticides
  getPesticides: (params: Record<string, string> = {}) => {
    const q = new URLSearchParams(params).toString();
    return withMockFallback(
      () => request<any[]>(`/pesticides${q ? `?${q}` : ''}`),
      () => mockStore.getPesticides(params)
    );
  },
  getPesticideDetail: (id: number) =>
    withMockFallback(
      () => request<any>(`/pesticides/${id}`),
      () => mockStore.getPesticides().find((p) => p.id === id)
    ),

  // Organic Alternatives
  getOrganicAlternatives: (params: Record<string, string> = {}) => {
    const q = new URLSearchParams(params).toString();
    return withMockFallback(
      () => request<any[]>(`/organic${q ? `?${q}` : ''}`),
      () => mockStore.getOrganicAlternatives(params)
    );
  },
  getOrganicDetail: (id: number) =>
    withMockFallback(
      () => request<any>(`/organic/${id}`),
      () => mockStore.getOrganicAlternatives().find((o) => o.id === id)
    ),

  // Comparison
  getComparisons: (crop?: string, pest?: string) => {
    const params = new URLSearchParams();
    if (crop) params.append('crop', crop);
    if (pest) params.append('pest', pest);
    const q = params.toString();
    return withMockFallback(
      () => request<any[]>(`/comparison${q ? `?${q}` : ''}`),
      () => mockStore.getComparisons(crop, pest)
    );
  },

  // Weather
  getWeather: (district: string = 'Bengaluru Rural') =>
    withMockFallback(
      () => request<any>(`/weather?district=${encodeURIComponent(district)}`),
      () => getMockWeather(district)
    ),

  // Regional
  getRegionalAdvisories: (params: Record<string, string> = {}) => {
    const q = new URLSearchParams(params).toString();
    return withMockFallback(
      () => request<any[]>(`/regional${q ? `?${q}` : ''}`),
      () => mockStore.getRegionalAdvisories(params)
    );
  },

  // Chat AI Assistant
  askAssistant: (message: string, sessionId: string = 'default-session', language: string = 'en') =>
    withMockFallback(
      () =>
        request<any>('/chat', {
          method: 'POST',
          body: JSON.stringify({ message, session_id: sessionId, language }),
        }),
      () => mockStore.askAssistant(message, sessionId, language)
    ),
  getChatHistory: (sessionId: string = 'default-session') =>
    withMockFallback(
      () => request<any[]>(`/chat/history?session_id=${encodeURIComponent(sessionId)}`),
      () => []
    ),

  // Activities
  getActivities: (crop?: string, isOrganic?: boolean) => {
    const params = new URLSearchParams();
    if (crop) params.append('crop', crop);
    if (isOrganic !== undefined) params.append('is_organic', String(isOrganic));
    const q = params.toString();
    return withMockFallback(
      () => request<any[]>(`/activities${q ? `?${q}` : ''}`),
      () => mockStore.getActivities(crop, isOrganic)
    );
  },
  logActivity: (data: any) =>
    withMockFallback(
      () => request<any>('/activities', { method: 'POST', body: JSON.stringify(data) }),
      () => mockStore.logActivity(data)
    ),
  updateActivity: (id: number, data: any) =>
    withMockFallback(
      () => request<any>(`/activities/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
      () => mockStore.getActivities().find((a) => a.id === id)
    ),
  deleteActivity: (id: number) =>
    withMockFallback(
      () => request<any>(`/activities/${id}`, { method: 'DELETE' }),
      () => mockStore.deleteActivity(id)
    ),

  // Education Hub
  getArticles: (category?: string, search?: string) => {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (search) params.append('search', search);
    const q = params.toString();
    return withMockFallback(
      () => request<any[]>(`/education${q ? `?${q}` : ''}`),
      () => mockStore.getArticles(category, search)
    );
  },
  getArticleDetail: (id: number) =>
    withMockFallback(
      () => request<any>(`/education/${id}`),
      () => mockStore.getArticles().find((a) => a.id === id)
    ),

  // Notifications
  getNotifications: () =>
    withMockFallback(
      () => request<any[]>('/notifications'),
      () => mockStore.getNotifications()
    ),
  markNotificationRead: (id: number) =>
    withMockFallback(
      () => request<any>(`/notifications/${id}/read`, { method: 'POST' }),
      () => mockStore.markNotificationRead(id)
    ),
  markAllNotificationsRead: () =>
    withMockFallback(
      () => request<any>('/notifications/read-all', { method: 'POST' }),
      () => mockStore.markAllNotificationsRead()
    ),

  // Dashboard Summary
  getDashboard: () =>
    withMockFallback(
      () => request<any>('/dashboard'),
      () => mockStore.getDashboard()
    ),
};
