export interface Project {
    id: number;
    name: string;
    status: string;
    createdAt: string;
}

export interface AuthorizationOptions {
    hasRole: Array<"admin" | "lead" | "developer">;
    allowSameUser?: boolean;
}

export interface SuccessResponse<T = any> {
  message?: string;
  count?: number;
  data: T;
}

export interface ErrorResponse {
  success: false;
  error: {
    message: string;
    code: string;
  };
  timestamp: string;
}