import { googleLogin, patientRegister, userGetMe, userLogin, userLogout } from '@/api/auth.api';
import { useMutation, useQuery } from '@tanstack/react-query';

export const useLogin = () => {
  return useMutation({
    mutationFn: userLogin,
  });
};

export const useGoogleAuthLogin = () => {
  return useMutation({
    mutationFn: googleLogin,
  });
};

export const useLogout = () => {
  return useMutation({
    mutationFn: userLogout,
  });
};

export const useGetMe = () => {
  return useQuery({
    queryKey: ['user'],
    queryFn: userGetMe,
    retry: false,
  });
};

export const usePatientRegister = () => {
  return useMutation({
    mutationFn: patientRegister,
  });
};
