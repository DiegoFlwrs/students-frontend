'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';
import { User, Lock, LogIn } from 'lucide-react';

export function LoginForm() {
  const [credentials, setCredentials] = useState({
    Username: '',
    Password: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const { login, loading } = useAuth();

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!credentials.Username.trim()) {
      newErrors.Username = 'El usuario es requerido';
    }

    if (!credentials.Password.trim()) {
      newErrors.Password = 'La contraseña es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      await login(credentials);
    } catch (error) {
      // El error se maneja en el hook useAuth
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center"
          >
            <LogIn className="w-8 h-8 text-white" />
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-900">Iniciar Sesión</h2>
          <p className="text-gray-600 mt-2">Ingresa a tu panel de administración</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <Input
              name="Username"
              type="text"
              placeholder="Usuario"
              value={credentials.Username}
              onChange={handleChange}
              error={errors.Username}
              className="pl-12"
            />
            <User className="absolute left-4 top-2.5 w-5 h-5 text-gray-400" />
          </div>

          <div className="relative">
            <Input
              name="Password"
              type="password"
              placeholder="Contraseña"
              value={credentials.Password}
              onChange={handleChange}
              error={errors.Password}
              className="pl-12"
            />
            <Lock className="absolute left-4 top-2.5 w-5 h-5 text-gray-400" />
          </div>

          <Button
            type="submit"
            loading={loading}
            className="w-full py-3 text-base font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Credenciales de prueba: <br />
            <span className="font-medium">Usuario: admin</span> <br />
            <span className="font-medium">Contraseña: 123456</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}