import apiClient from '@/lib/apiClient';

export const userLogin = async (payload: { email: string; password: string }) => {
  return apiClient('/auth/login', { method: 'POST', body: payload });
};

export const userLogout = async () => {
  return apiClient('/auth/logout', { method: 'POST' });
};

export const userGetMe = async () => {
  return apiClient('/auth/me', { method: 'GET' });
};

export const googleLogin = async (payload: { idToken: string }) => {
  return apiClient('/auth/google', { method: 'POST', body: payload });
};

export const patientRegister = async (payload: {
  name: string;
  email: string;
  phone?: string;
  password: string;
}) => {
  return apiClient('/auth/register', { method: 'POST', body: payload });
};
