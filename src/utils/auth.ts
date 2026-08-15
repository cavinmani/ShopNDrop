export interface AdminUser {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  phoneNumber?: string;
  modules?: string[];
  profileImage?: string;
  role?: string;
}

export interface LoginResponse {
  message: string;
  token?: string;
  accessToken?: string;
  user?: AdminUser;
  admin?: AdminUser;
  data?: {
    token?: string;
    user?: AdminUser;
  };
  success?: boolean;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

const TOKEN_KEY = "admin_token";
const USER_KEY = "admin_user";

/**
 * Log in admin using email/phone and password against Express backend API
 */
export async function loginAdmin(
  email: string,
  password: string
): Promise<{ success: boolean; token?: string; user?: AdminUser; message?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data: LoginResponse = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || (data as any).error || "Invalid email/phone or password.",
      };
    }

    // Extract token and user from API response formats
    const token = data.token || data.accessToken || data.data?.token;
    const user = data.user || data.admin || data.data?.user;

    if (token) {
      setAuthSession(token, user);
      return {
        success: true,
        token,
        user,
        message: data.message || "Login successful",
      };
    }

    return {
      success: false,
      message: "Authentication succeeded but no security token was returned.",
    };
  } catch (err: any) {
    console.error("Login API network error:", err);
    return {
      success: false,
      message: err?.message?.includes("Failed to fetch")
        ? "Unable to connect to the backend server. Please make sure the API server is running on port 3001."
        : err?.message || "An unexpected error occurred during login.",
    };
  }
}

/**
 * Save authentication token and user payload in localStorage
 */
export function setAuthSession(token: string, user?: AdminUser): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
}

/**
 * Get stored auth token
 */
export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Get stored authenticated user info
 */
export function getAuthUser(): AdminUser | null {
  if (typeof window === "undefined") return null;
  const userStr = localStorage.getItem(USER_KEY);
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch (e) {
    return null;
  }
}

/**
 * Check whether the user is logged in
 */
export function isAuthenticated(): boolean {
  return !!getAuthToken();
}

/**
 * Log out user and clear stored authentication data
 */
export function logout(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem("admin_active_nav");
}
