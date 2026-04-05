import type { AxiosError } from 'axios';
import { api } from '../lib/api';
import { useAuthStore } from '../store/useUserStore';
import type { AuthResponse, ActionResponse, LoginForm, SignupForm } from '../types/auth';

export const loginAction = async (formData: LoginForm): Promise<ActionResponse> => {
    try {
        const response = await api.post<AuthResponse>('/login', formData);

        useAuthStore.getState().setAuth(response.data.user);

        return {
            success: true,
            message: response.data.message
        };
    } catch (err) {
        const axiosError = err as AxiosError<AuthResponse>;
        return {
            success: false,
            message: axiosError.response?.data?.message || 'Login failed',
            errors: axiosError.response?.data?.errors
        };
    }
};

export const signupAction = async (formData: SignupForm) => {
    try {
        const response = await api.post<AuthResponse>('/signup', formData);
        
        return {
            success: true,
            message: response.data.message
        }
    } catch (err) {
        const axiosError = err as AxiosError<AuthResponse>;
        return {
            success: false,
            message: axiosError.response?.data.message || 'Signup Failed',
            errors: axiosError.response?.data?.errors
        }
    }

}

export const logout = async () => {
    try {
        const response = await api.post('/logout');
        console.log(response);
    } catch (error) {
        console.error("Logout API failed:", error);
    } finally {

        useAuthStore.getState().setAuth(null);
        localStorage.removeItem('firespear-auth');
    }
};

