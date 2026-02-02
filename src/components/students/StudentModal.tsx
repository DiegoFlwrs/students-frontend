/* eslint-disable */
'use client';

import React, { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CreateStudentRequest, UpdateStudentRequest, Student } from '@/types/student.types';
import { User, Mail, Calendar, BookOpen } from 'lucide-react';

interface StudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CreateStudentRequest | UpdateStudentRequest) => Promise<boolean>;
  student?: Student | null;
  loading?: boolean;
}

export function StudentModal({
  isOpen,
  onClose,
  onSave,
  student = null,
  loading = false
}: StudentModalProps) {
  const [formData, setFormData] = useState({
    FirstName: '',
    LastName: '',
    Email: '',
    Age: '',
    Course: ''
  });
  
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    if (student) {
      setFormData({
        FirstName: student.FirstName,
        LastName: student.LastName,
        Email: student.Email,
        Age: student.Age.toString(),
        Course: student.Course
      });
    } else {
      setFormData({
        FirstName: '',
        LastName: '',
        Email: '',
        Age: '',
        Course: ''
      });
    }
    setErrors({});
  }, [student, isOpen]);

  const validateForm = (): boolean => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.FirstName.trim()) {
      newErrors.FirstName = 'El nombre es requerido';
    }

    if (!formData.LastName.trim()) {
      newErrors.LastName = 'El apellido es requerido';
    }

    if (!formData.Email.trim()) {
      newErrors.Email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.Email)) {
      newErrors.Email = 'El email no tiene un formato válido';
    }

    if (!formData.Age.trim()) {
      newErrors.Age = 'La edad es requerida';
    } else if (parseInt(formData.Age) <= 0 || parseInt(formData.Age) > 100) {
      newErrors.Age = 'La edad debe ser entre 1 y 100 años';
    }

    if (!formData.Course.trim()) {
      newErrors.Course = 'El curso es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const studentData = {
      FirstName: formData.FirstName.trim(),
      LastName: formData.LastName.trim(),
      Email: formData.Email.trim(),
      Age: parseInt(formData.Age),
      Course: formData.Course.trim()
    };

    const success = await onSave(studentData);
    if (success) {
      onClose();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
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
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={student ? 'Editar Estudiante' : 'Nuevo Estudiante'}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Input
              name="FirstName"
              type="text"
              label="Nombre"
              placeholder="Ej: Juan"
              value={formData.FirstName}
              onChange={handleChange}
              error={errors.FirstName}
              className="pl-10"
            />
            <User className="absolute left-3 top-8 w-4 h-4 text-gray-400" />
          </div>

          <div className="relative">
            <Input
              name="LastName"
              type="text"
              label="Apellido"
              placeholder="Ej: Pérez"
              value={formData.LastName}
              onChange={handleChange}
              error={errors.LastName}
              className="pl-10"
            />
            <User className="absolute left-3 top-8 w-4 h-4 text-gray-400" />
          </div>
        </div>

        <div className="relative">
          <Input
            name="Email"
            type="email"
            label="Email"
            placeholder="juan.perez@ejemplo.com"
            value={formData.Email}
            onChange={handleChange}
            error={errors.Email}
            className="pl-10"
          />
          <Mail className="absolute left-3 top-8 w-4 h-4 text-gray-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Input
              name="Age"
              type="number"
              label="Edad"
              placeholder="Ej: 20"
              value={formData.Age}
              onChange={handleChange}
              error={errors.Age}
              min="1"
              max="100"
              className="pl-10"
            />
            <Calendar className="absolute left-3 top-8 w-4 h-4 text-gray-400" />
          </div>

          <div className="relative">
            <Input
              name="Course"
              type="text"
              label="Curso"
              placeholder="Ej: Ingeniería de Sistemas"
              value={formData.Course}
              onChange={handleChange}
              error={errors.Course}
              className="pl-10"
            />
            <BookOpen className="absolute left-3 top-8 w-4 h-4 text-gray-400" />
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={loading}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            loading={loading}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {loading 
              ? (student ? 'Actualizando...' : 'Creando...') 
              : (student ? 'Actualizar' : 'Crear')
            }
          </Button>
        </div>
      </form>
    </Modal>
  );
}