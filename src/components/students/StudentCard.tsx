'use client';

import React from 'react';
import { Student } from '@/types/student.types';
import { Button } from '@/components/ui/Button';
import { formatDate, getInitials } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Edit2, Trash2, Mail, Calendar, BookOpen, User } from 'lucide-react';

interface StudentCardProps {
  student: Student;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
  deleting: boolean;
}

export function StudentCard({
  student,
  onEdit,
  onDelete,
  deleting
}: StudentCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white font-semibold text-lg backdrop-blur-sm">
            {getInitials(student.FirstName, student.LastName)}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white">
              {student.FullName}
            </h3>
            <p className="text-blue-100 text-sm">ID: {student.Id}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 space-y-3">
        <div className="flex items-center space-x-2 text-gray-600">
          <Mail className="w-4 h-4" />
          <span className="text-sm">{student.Email}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-600">
            <User className="w-4 h-4" />
            <span className="text-sm">{student.Age} años</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm font-medium text-blue-600">
              {student.Course}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-gray-500 text-xs">
          <Calendar className="w-3 h-3" />
          <span>Creado: {formatDate(student.CreatedAt)}</span>
        </div>

        {student.UpdatedAt !== student.CreatedAt && (
          <div className="flex items-center space-x-2 text-gray-500 text-xs">
            <Calendar className="w-3 h-3" />
            <span>Actualizado: {formatDate(student.UpdatedAt)}</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex justify-end space-x-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => onEdit(student)}
          className="flex items-center space-x-1"
        >
          <Edit2 className="w-3 h-3" />
          <span>Editar</span>
        </Button>
        <Button
          size="sm"
          variant="danger"
          onClick={() => onDelete(student)}
          loading={deleting}
          className="flex items-center space-x-1"
        >
          <Trash2 className="w-3 h-3" />
          <span>Eliminar</span>
        </Button>
      </div>
    </motion.div>
  );
}