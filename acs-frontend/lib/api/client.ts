import axios, { AxiosError, AxiosInstance } from 'axios';
import type {
  AuthResponse,
  ApiResponse,
  AnalysisResult,
  Project,
  Constraints,
  GraphData,
} from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

class APIService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor - add auth token
    this.api.interceptors.request.use(
      (config) => {
        if (typeof window !== 'undefined') {
          const token = localStorage.getItem('acs_token');
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor - handle 401
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401 && typeof window !== 'undefined') {
          localStorage.removeItem('acs_token');
          localStorage.removeItem('acs_user');
          window.location.href = '/auth/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // ============ AUTH ENDPOINTS ============
  
  async signup(name: string, email: string, password: string): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/auth/signup', {
      name,
      email,
      password,
    });
    return response.data;
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/auth/login', {
      email,
      password,
    });
    return response.data;
  }

  async getProfile(): Promise<ApiResponse> {
    const response = await this.api.get('/auth/profile');
    return response.data;
  }

  // ============ ANALYSIS ENDPOINT ============
  
  async analyzeProject(
    constraints: Constraints,
    saveProject: boolean = true,
    projectName: string = 'Untitled Project',
    projectDescription?: string
  ): Promise<ApiResponse<AnalysisResult>> {
    const response = await this.api.post<ApiResponse<AnalysisResult>>(
      '/analysis/analyze',
      {
        constraints,
        saveProject,
        projectName,
        projectDescription,
      }
    );
    return response.data;
  }

  // ============ PROJECT ENDPOINTS ============
  
  async saveProject(
    name: string,
    description: string,
    constraints: Constraints
  ): Promise<ApiResponse> {
    const response = await this.api.post('/project/save', {
      name,
      description,
      constraints,
    });
    return response.data;
  }

  async getAllProjects(): Promise<ApiResponse<Project[]>> {
    const response = await this.api.get<ApiResponse<Project[]>>('/project/user/all');
    return response.data;
  }

  async getProjectById(id: string): Promise<ApiResponse<Project>> {
    const response = await this.api.get<ApiResponse<Project>>(`/project/${id}`);
    return response.data;
  }

  async updateProject(
    id: string,
    updates: Partial<Pick<Project, 'name' | 'description' | 'constraints'>>
  ): Promise<ApiResponse> {
    const response = await this.api.put(`/project/${id}`, updates);
    return response.data;
  }

  async deleteProject(id: string): Promise<ApiResponse> {
    const response = await this.api.delete(`/project/${id}`);
    return response.data;
  }

  // ============ GRAPH ENDPOINTS ============
  
  async getProjectGraphs(projectId: string): Promise<ApiResponse<GraphData>> {
    const response = await this.api.get<ApiResponse<GraphData>>(
      `/graphs/project/${projectId}`
    );
    return response.data;
  }
}

// Export singleton instance
export const api = new APIService();
export default api;
