import axios from 'axios';
import type { AxiosRequestConfig } from 'axios';
import type { ApiResponse, Blog, Course, DashboardData, Enrollment, User } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true
});

let refreshPromise: Promise<void> | null = null;

const shouldSkipRefresh = (url = '') =>
  ['/auth/login', '/auth/signup', '/auth/refresh', '/auth/logout'].some((route) => url.includes(route));

const refreshAccessToken = async () => {
  if (!refreshPromise) {
    refreshPromise = axios
      .post(`${API_BASE_URL}/auth/refresh`, {}, { withCredentials: true })
      .then(() => undefined)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const isNetworkError = !error.response;
    if (isNetworkError) {
      const message =
        process.env.NODE_ENV === 'production'
          ? 'Unable to reach server. Check NEXT_PUBLIC_API_URL and backend CORS FRONTEND_URL settings.'
          : `Unable to reach API at ${API_BASE_URL}. Make sure the backend server is running.`;
      return Promise.reject(new Error(message));
    }

    const status = error.response?.status;
    const originalRequest = (error.config || {}) as AxiosRequestConfig & { _retry?: boolean };

    if (status === 401 && !originalRequest._retry && !shouldSkipRefresh(originalRequest.url)) {
      originalRequest._retry = true;
      try {
        await refreshAccessToken();
        return api(originalRequest);
      } catch (refreshError) {
        const message = refreshError instanceof Error ? refreshError.message : 'Session expired. Please log in again.';
        return Promise.reject(new Error(message));
      }
    }

    const fieldErrors = error.response?.data?.errors?.fieldErrors;
    const firstFieldError =
      fieldErrors && typeof fieldErrors === 'object'
        ? Object.values(fieldErrors).flat().find((item) => typeof item === 'string')
        : null;

    const message = firstFieldError || error.response?.data?.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

export const authApi = {
  signup: async (payload: { name: string; email: string; password: string }) => {
    const { data } = await api.post<ApiResponse<unknown>>('/auth/signup', payload);
    return data;
  },
  login: async (payload: { email: string; password: string }) => {
    const { data } = await api.post<ApiResponse<unknown>>('/auth/login', payload);
    return data;
  },
  refresh: async () => {
    const { data } = await api.post<ApiResponse<unknown>>('/auth/refresh');
    return data;
  },
  logout: async () => {
    const { data } = await api.post<ApiResponse<unknown>>('/auth/logout');
    return data;
  },
  me: async () => {
    const { data } = await api.get<{ success: boolean; user: User }>('/auth/me');
    return data;
  },
  updateProfile: async (payload: Partial<User>) => {
    const { data } = await api.patch<{ success: boolean; user: User }>('/auth/me', payload);
    return data;
  }
};

export const courseApi = {
  list: async (params?: Record<string, string | number | boolean>) => {
    const { data } = await api.get<ApiResponse<Course[]>>('/courses', { params });
    return data;
  },
  bySlug: async (slug: string) => {
    const { data } = await api.get<ApiResponse<Course>>(`/courses/slug/${slug}`);
    return data;
  },
  create: async (payload: Partial<Course>) => {
    const { data } = await api.post<ApiResponse<Course>>('/courses', payload);
    return data;
  },
  update: async (id: string, payload: Partial<Course>) => {
    const { data } = await api.patch<ApiResponse<Course>>(`/courses/id/${id}`, payload);
    return data;
  },
  remove: async (id: string) => {
    const { data } = await api.delete<{ success: boolean; message: string }>(`/courses/id/${id}`);
    return data;
  }
};

export const blogApi = {
  list: async (params?: Record<string, string | number>) => {
    const { data } = await api.get<ApiResponse<Blog[]>>('/blogs', { params });
    return data;
  },
  bySlug: async (slug: string) => {
    const { data } = await api.get<ApiResponse<Blog>>(`/blogs/slug/${slug}`);
    return data;
  },
  create: async (payload: Partial<Blog>) => {
    const { data } = await api.post<ApiResponse<Blog>>('/blogs', payload);
    return data;
  },
  update: async (id: string, payload: Partial<Blog>) => {
    const { data } = await api.patch<ApiResponse<Blog>>(`/blogs/id/${id}`, payload);
    return data;
  },
  remove: async (id: string) => {
    const { data } = await api.delete<{ success: boolean; message: string }>(`/blogs/id/${id}`);
    return data;
  }
};

export const enrollmentApi = {
  enroll: async (courseId: string) => {
    const { data } = await api.post<ApiResponse<Enrollment>>(`/enrollments/${courseId}`);
    return data;
  },
  myEnrollments: async () => {
    const { data } = await api.get<ApiResponse<Enrollment[]>>('/enrollments/me');
    return data;
  },
  updateProgress: async (id: string, progress: number) => {
    const { data } = await api.patch<ApiResponse<Enrollment>>(`/enrollments/${id}/progress`, { progress });
    return data;
  },
  certificates: async () => {
    const { data } = await api.get<ApiResponse<Enrollment[]>>('/enrollments/certificates/me');
    return data;
  }
};

export const dashboardApi = {
  overview: async () => {
    const { data } = await api.get<ApiResponse<DashboardData>>('/dashboard/me');
    return data;
  }
};

export const userApi = {
  list: async () => {
    const { data } = await api.get<ApiResponse<User[]>>('/users');
    return data;
  },
  updateRole: async (id: string, role: 'student' | 'admin') => {
    const { data } = await api.patch<ApiResponse<User>>(`/users/${id}/role`, { role });
    return data;
  },
  remove: async (id: string) => {
    const { data } = await api.delete<{ success: boolean; message: string }>(`/users/${id}`);
    return data;
  }
};

export const contactApi = {
  submit: async (payload: { name: string; email: string; subject: string; message: string }) => {
    const { data } = await api.post<{ success: boolean; message: string }>('/contact', payload);
    return data;
  }
};

export default api;

