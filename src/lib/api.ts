const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: { field?: string; message: string }[];
}

export interface ApiProfile {
  _id?: string;
  fullName: string;
  badgeText?: string;
  degreeHeadline: string;
  currentYearLabel?: string;
  tagline: string;
  rolesLine: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  heroPortraitUrl: string;
  aboutPortraitUrl: string;
  contact: {
    phone: string;
    email: string;
    linkedinLabel: string;
    linkedinUrl: string;
    githubLabel: string;
    githubUrl: string;
  };
}

export interface ApiSkill {
  _id: string;
  name: string;
  category: 'Technical' | 'Professional' | 'Additional';
  detail: string;
  iconKey:
    | 'code'
    | 'cpu'
    | 'activity'
    | 'wifi'
    | 'network'
    | 'sparkles'
    | 'message'
    | 'flame'
    | 'layers'
    | 'cable'
    | 'wrench'
    | 'shield';
  order: number;
}

export interface ApiExperience {
  _id: string;
  company: string;
  position: string;
  location: string;
  duration: string;
  highlights: string[];
  order: number;
}

export interface ApiEducation {
  _id: string;
  institution: string;
  degree: string;
  status: string;
  period: string;
  milestones?: { year: string; title: string; description: string }[];
  order: number;
}

export interface ApiContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface ApiAdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function resolveMediaUrl(url: string): string {
  if (!url) return '/haresh-portrait.jpg';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  if (url.startsWith('/uploads/') && API_BASE) return `${API_BASE}${url}`;
  return url;
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const isFormData = options.body instanceof FormData;
  const headers: HeadersInit = isFormData
    ? { ...(options.headers || {}) }
    : {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  let payload: ApiResponse<T> = { success: false, message: 'Unexpected server response.' };
  try {
    payload = await res.json();
  } catch {
    // Non-JSON error body
  }

  if (!res.ok) {
    throw new Error(payload.message || `Request failed (${res.status})`);
  }

  return payload;
}

export const api = {
  // Health
  health: () => request<{ database: string; service: string }>('/api/health'),

  // Auth
  login: (email: string, password: string) =>
    request<{ admin: ApiAdminUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  logout: () => request<null>('/api/auth/logout', { method: 'POST' }),
  me: () => request<{ admin: ApiAdminUser }>('/api/auth/me'),
  changePassword: (currentPassword: string, newPassword: string) =>
    request<null>('/api/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),

  // Profile
  getProfile: () => request<ApiProfile>('/api/profile'),
  updateProfile: (data: Partial<ApiProfile>) =>
    request<ApiProfile>('/api/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // Skills
  getSkills: () => request<ApiSkill[]>('/api/skills'),
  createSkill: (data: Omit<ApiSkill, '_id'>) =>
    request<ApiSkill>('/api/skills', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateSkill: (id: string, data: Partial<Omit<ApiSkill, '_id'>>) =>
    request<ApiSkill>(`/api/skills/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteSkill: (id: string) =>
    request<null>(`/api/skills/${id}`, { method: 'DELETE' }),

  // Experience
  getExperience: () => request<ApiExperience[]>('/api/experience'),
  createExperience: (data: Omit<ApiExperience, '_id'>) =>
    request<ApiExperience>('/api/experience', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateExperience: (id: string, data: Partial<Omit<ApiExperience, '_id'>>) =>
    request<ApiExperience>(`/api/experience/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteExperience: (id: string) =>
    request<null>(`/api/experience/${id}`, { method: 'DELETE' }),

  // Education
  getEducation: () => request<ApiEducation[]>('/api/education'),
  createEducation: (data: Omit<ApiEducation, '_id'>) =>
    request<ApiEducation>('/api/education', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateEducation: (id: string, data: Partial<Omit<ApiEducation, '_id'>>) =>
    request<ApiEducation>(`/api/education/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteEducation: (id: string) =>
    request<null>(`/api/education/${id}`, { method: 'DELETE' }),

  // Contact
  submitContact: (data: {
    name: string;
    email: string;
    subject: string;
    message: string;
    website?: string;
  }) =>
    request<{ id: string }>('/api/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getMessages: () => request<ApiContactMessage[]>('/api/contact/messages'),
  toggleMessageRead: (id: string, isRead: boolean) =>
    request<ApiContactMessage>(`/api/contact/messages/${id}/read`, {
      method: 'PATCH',
      body: JSON.stringify({ isRead }),
    }),
  deleteMessage: (id: string) =>
    request<null>(`/api/contact/messages/${id}`, { method: 'DELETE' }),

  // Portrait Upload
  uploadPortrait: (file: File, target: 'hero' | 'about') => {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('target', target);
    return request<{ url: string; target: string; profile: ApiProfile }>(
      '/api/upload/portrait',
      {
        method: 'POST',
        body: formData,
      }
    );
  },
};
