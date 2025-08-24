import api from '@api/client';
import { AxiosError } from 'axios';


export type LoginDto = { email: string; password: string };
export type AuthResponse = { token: string; user: { id: string; name: string; email: string } };


export async function loginService(payload: LoginDto): Promise<AuthResponse> {
try {
const { data } = await api.post<AuthResponse>('/auth/login', payload);
return data;
} catch (e) {
const err = e as AxiosError<any>;
throw new Error(err.response?.data?.message || 'Login failed');
}
}