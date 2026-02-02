/* eslint-disable */
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthService } from '@/services/auth.service';
import { LoginRequest, User } from '@/types/auth.types';
import toast from 'react-hot-toast';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const currentUser = AuthService.getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const login = async (credentials: LoginRequest) => {
    try {
      setLoading(true);
      console.log('🔄 Iniciando login...');
      
      const response = await AuthService.login(credentials);
      console.log('✅ Login exitoso:', response);
      
      const newUser: User = {
        Username: response.Username,
        Role: response.Role,
        Token: response.Token
      };
      
      setUser(newUser);
      console.log('✅ Usuario establecido:', newUser);
      
      toast.success(`¡Bienvenido, ${response.Username}!`);
      
      // Redirigir inmediatamente
      console.log('🔄 Redirigiendo al dashboard...');
      router.push('/dashboard');
      
    } catch (error: any) {
      console.error('❌ Error en useAuth login:', error);
      toast.error(error.message || 'Error desconocido al iniciar sesión');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    AuthService.logout();
    setUser(null);
    router.push('/login');
    toast.success('Sesión cerrada correctamente');
  };

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user
  };
}