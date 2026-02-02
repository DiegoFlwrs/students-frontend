export interface Student {
  Id: number;
  FirstName: string;
  LastName: string;
  FullName: string;
  Email: string;
  Age: number;
  Course: string;
  CreatedAt: string;
  UpdatedAt: string;
}

export interface CreateStudentRequest {
  FirstName: string;
  LastName: string;
  Email: string;
  Age: number;
  Course: string;
}

export interface UpdateStudentRequest {
  FirstName: string;
  LastName: string;
  Email: string;
  Age: number;
  Course: string;
}

export interface ApiResponse<T> {
  Success: boolean;
  Message: string;
  Data?: T;
}