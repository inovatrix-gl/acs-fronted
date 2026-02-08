import axios, { AxiosError } from 'axios';
import { AuthResponse, ApiResponse, AnalysisResult, Project, Constraints } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  signup: async (name: string, email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/signup', { name, email, password });
    return response.data;
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', { email, password });
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
};

// Project API
export const projectAPI = {
  analyze: async (
    constraints: Constraints,
    saveProject: boolean = false,
    projectName?: string,
    projectDescription?: string
  ): Promise<ApiResponse<AnalysisResult>> => {
    const response = await api.post<ApiResponse<AnalysisResult>>('/analysis/analyze', {
      constraints,
      saveProject,
      projectName,
      projectDescription,
    });
    return response.data;
  },

  save: async (name: string, description: string, constraints: Constraints) => {
    const response = await api.post('/project/save', {
      name,
      description,
      constraints,
    });
    return response.data;
  },

  getAll: async (): Promise<ApiResponse<Project[]>> => {
    const response = await api.get<ApiResponse<Project[]>>('/project/user/all');
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Project>> => {
    const response = await api.get<ApiResponse<Project>>(`/project/${id}`);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/project/${id}`);
    return response.data;
  },
};

// Graph API
export const graphAPI = {
  getProjectGraphs: async (projectId: string) => {
    const response = await api.get(`/graphs/project/${projectId}`);
    return response.data;
  },
};

export default api;
