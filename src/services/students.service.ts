/* eslint-disable */
import { studentsAPI } from './api';
import { Student, CreateStudentRequest, UpdateStudentRequest, ApiResponse } from '@/types/student.types';

export class StudentsService {
  static async getAllStudents(): Promise<Student[]> {
    try {
      const response = await studentsAPI.get<ApiResponse<Student[]>>('/dev/students');
      return response.data.Data || [];
    } catch (error: any) {
      throw new Error(error.response?.data?.Message || 'Error al obtener estudiantes');
    }
  }

  static async getStudentById(id: number): Promise<Student> {
    try {
      const response = await studentsAPI.get<ApiResponse<Student>>(`/dev/students/${id}`);
      if (!response.data.Data) {
        throw new Error('Estudiante no encontrado');
      }
      return response.data.Data;
    } catch (error: any) {
      throw new Error(error.response?.data?.Message || 'Error al obtener estudiante');
    }
  }

  static async createStudent(student: CreateStudentRequest): Promise<Student> {
    try {
      const response = await studentsAPI.post<ApiResponse<Student>>('/dev/students', student);
      if (!response.data.Data) {
        throw new Error('Error al crear estudiante');
      }
      return response.data.Data;
    } catch (error: any) {
      throw new Error(error.response?.data?.Message || 'Error al crear estudiante');
    }
  }

  static async updateStudent(id: number, student: UpdateStudentRequest): Promise<void> {
    try {
      await studentsAPI.put(`/dev/students/${id}`, student);
    } catch (error: any) {
      throw new Error(error.response?.data?.Message || 'Error al actualizar estudiante');
    }
  }

  static async deleteStudent(id: number): Promise<void> {
    try {
      await studentsAPI.delete(`/dev/students/${id}`);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Error al eliminar estudiante');
    }
  }
}