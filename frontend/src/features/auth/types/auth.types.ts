export interface AuthUser {
    id: number | null;
    name: string;
}

export interface LoginRequest {
    name: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    tokenType: string;
    expiresIn: number;
}
