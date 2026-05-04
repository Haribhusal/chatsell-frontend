export interface User {
  id: string;
  email: string;
  businessName: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  message?: string;
}
