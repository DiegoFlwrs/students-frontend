/* eslint-disable */
import { authAPI } from './api';
import { LoginRequest, LoginResponse, User } from '@/types/auth.types';

// Función para manejar cookies
function setCookie(name: string, value: string, days: number) {
  const expires = new Date();
  expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
}

function deleteCookie(name: string) {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
}

export class AuthService {
  static async login(credentials: LoginRequest): Promise<LoginResponse> {
    try {

      console.log('✅ credentials:', credentials);

      const response = await authAPI.post<LoginResponse>('/dev/auth/login', {
        Username: credentials.Username,
        Password: credentials.Password
      });
      
      console.log('✅ Login response:', response.data);
      
      // Validar que tenemos los campos necesarios
      if (!response.data.Token || !response.data.Username || !response.data.Role) {
        throw new Error('Respuesta inválida del servidor - faltan campos obligatorios');
      }
      
      const { Token, Username, Role, ExpiresAt } = response.data;
      
      // Guardar en localStorage y cookies
      localStorage.setItem('token', Token);
      localStorage.setItem('user', JSON.stringify({ Username, Role, Token }));
      
      // Guardar token en cookies para el middleware (7 días)
      setCookie('token', Token, 7);
      
      console.log('✅ Datos guardados correctamente');
      
      return response.data;
    } catch (error: any) {
      console.error('❌ Error en login:', error);
      
      // Si es un error de validación interna, usar ese mensaje
      if (error.message && !error.response) {
        throw error;
      }
      
      // Si es un error de la API
      const errorMessage = error.response?.data?.Message || 
                          error.response?.data?.message || 
                          error.message || 
                          'Error al iniciar sesión';
      
      throw new Error(errorMessage);
    }
  }

  static logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // También limpiar cookies
    deleteCookie('token');
  }

  static getCurrentUser(): User | null {
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  }

  static isAuthenticated(): boolean {
    const token = localStorage.getItem('token');
    return !!token;
  }
}