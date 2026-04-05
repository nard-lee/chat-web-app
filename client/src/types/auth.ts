export interface User {
    id: string;
    full_name: string;
    email: string;
    role: string;
    avatar: string | null;
}

export interface LoginForm {
    email: string;
    password: string;
}

export interface SignupForm {
    full_name: string;
    email: string;
    password: string;
}

export interface ValidationError {
    path: string;
    message: string;
}

export interface AuthResponse {
    message: string;
    user: User;
    errors?: ValidationError[];
}

export type ActionResponse = {
    success: true;
    message: string;
} | {
    success: false;
    message: string;
    errors?: ValidationError[];
};
