/* eslint-disable */
'use client';

import React, { useState } from 'react';
import { StudentCard } from './StudentCard';
import { StudentModal } from './StudentModal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { useStudents } from '@/hooks/useStudents';
import { Student } from '@/types/student.types';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Users, RefreshCw, AlertTriangle } from 'lucide-react';

export function StudentsList() {
  const {
    students,
    loading,
    creating,
    updating,
    deleting,
    fetchStudents,
    createStudent,
    updateStudent,
    deleteStudent
  } = useStudents();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Estados para modal de confirmación
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);

  const filteredStudents = students.filter(student =>
    student.FullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.Email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.Course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = () => {
    setSelectedStudent(null);
    setIsModalOpen(true);
  };

  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleSave = async (studentData: any) => {
    if (selectedStudent) {
      return await updateStudent(selectedStudent.Id, studentData);
    } else {
      return await createStudent(studentData);
    }
  };

  const handleDelete = async (student: Student) => {
    setStudentToDelete(student);
    setIsConfirmModalOpen(true);
  };

  const confirmDelete = async () => {
    if (studentToDelete) {
      await deleteStudent(studentToDelete.Id);
      setIsConfirmModalOpen(false);
      setStudentToDelete(null);
    }
  };

  const cancelDelete = () => {
    setIsConfirmModalOpen(false);
    setStudentToDelete(null);
  };

  const handleRefresh = () => {
    fetchStudents();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando estudiantes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Estudiantes</h2>
            <p className="text-gray-600">Gestiona la información de los estudiantes</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <Button
            variant="secondary"
            onClick={handleRefresh}
            className="flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Actualizar</span>
          </Button>
          <Button
            onClick={handleCreate}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="w-4 h-4" />
            <span>Nuevo Estudiante</span>
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Input
          type="text"
          placeholder="Buscar por nombre, email o curso..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 bg-white"
        />
        <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
      </div>

      {/* Stats */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Total de estudiantes: <span className="font-semibold text-gray-900">{students.length}</span>
          </div>
          {searchTerm && (
            <div className="text-sm text-gray-600">
              Mostrando: <span className="font-semibold text-gray-900">{filteredStudents.length}</span> resultados
            </div>
          )}
        </div>
      </div>

      {/* Students Grid */}
      {filteredStudents.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {searchTerm ? 'No se encontraron resultados' : 'No hay estudiantes registrados'}
          </h3>
          <p className="text-gray-600 mb-6">
            {searchTerm 
              ? 'Intenta con otros términos de búsqueda'
              : 'Comienza agregando tu primer estudiante'
            }
          </p>
          {!searchTerm && (
            <Button
              onClick={handleCreate}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Agregar Estudiante
            </Button>
          )}
        </motion.div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredStudents.map((student) => (
              <StudentCard
                key={student.Id}
                student={student}
                onEdit={handleEdit}
                onDelete={() => handleDelete(student)}
                deleting={deleting === student.Id}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Modal */}
      <StudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        student={selectedStudent}
        loading={creating || updating}
      />

      {/* Modal de confirmación para eliminar */}
      <Modal
        isOpen={isConfirmModalOpen}
        onClose={cancelDelete}
        title=""
        size="sm"
      >
        <div className="text-center p-6">
          {/* Icono */}
          <div className="mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-red-100 mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>

          {/* Título */}
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Eliminar Estudiante
          </h3>

          {/* Mensaje */}
          <p className="text-sm text-gray-500 mb-6">
            ¿Estás seguro de que deseas eliminar a{' '}
            <span className="font-medium text-gray-900">
              {studentToDelete?.FullName}
            </span>
            ? Esta acción no se puede deshacer.
          </p>

          {/* Botones */}
          <div className="flex justify-center space-x-3">
            <Button
              type="button"
              variant="secondary"
              onClick={cancelDelete}
              disabled={deleting === studentToDelete?.Id}
              className="px-6"
            >
              Cancelar
            </Button>
            <Button
              type="button"
              variant="danger"
              onClick={confirmDelete}
              loading={deleting === studentToDelete?.Id}
              className="px-6"
            >
              {deleting === studentToDelete?.Id ? 'Eliminando...' : 'Eliminar'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}