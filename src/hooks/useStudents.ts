/* eslint-disable */
'use client';

import { useState, useEffect } from 'react';
import { StudentsService } from '@/services/students.service';
import { Student, CreateStudentRequest, UpdateStudentRequest } from '@/types/student.types';
import toast from 'react-hot-toast';

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState<number | null>(null);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await StudentsService.getAllStudents();
      setStudents(data);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const createStudent = async (studentData: CreateStudentRequest): Promise<boolean> => {
    try {
      setCreating(true);
      const newStudent = await StudentsService.createStudent(studentData);
      setStudents(prev => [newStudent, ...prev]);
      toast.success('Estudiante creado exitosamente');
      return true;
    } catch (error: any) {
      toast.error(error.message);
      return false;
    } finally {
      setCreating(false);
    }
  };

  const updateStudent = async (id: number, studentData: UpdateStudentRequest): Promise<boolean> => {
    try {
      setUpdating(true);
      await StudentsService.updateStudent(id, studentData);
      
      // Actualizar el estudiante en la lista local
      setStudents(prev =>
        prev.map(student =>
          student.Id === id
            ? { 
                ...student, 
                ...studentData,
                FullName: `${studentData.FirstName} ${studentData.LastName}`,
                UpdatedAt: new Date().toISOString()
              }
            : student
        )
      );
      
      toast.success('Estudiante actualizado exitosamente');
      return true;
    } catch (error: any) {
      toast.error(error.message);
      return false;
    } finally {
      setUpdating(false);
    }
  };

  const deleteStudent = async (id: number): Promise<boolean> => {
    try {
      setDeleting(id);
      await StudentsService.deleteStudent(id);
      setStudents(prev => prev.filter(student => student.Id !== id));
      toast.success('Estudiante eliminado exitosamente');
      return true;
    } catch (error: any) {
      toast.error(error.message);
      return false;
    } finally {
      setDeleting(null);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return {
    students,
    loading,
    creating,
    updating,
    deleting,
    fetchStudents,
    createStudent,
    updateStudent,
    deleteStudent
  };
}