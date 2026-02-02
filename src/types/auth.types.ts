export interface LoginRequest {
  Username: string;
  Password: string;
}

export interface LoginResponse {
  Token: string;
  Username: string;
  Role: string;
  ExpiresAt: string;
}

export interface User {
  Username: string;
  Role: string;
  Token: string;
}