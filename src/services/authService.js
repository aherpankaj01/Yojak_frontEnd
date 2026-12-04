import apiClient, { setSessionActive } from "./apiClient";

export class AuthService {
    async createAccount({ name, email, password }) {
        const response = await apiClient.post(
            "/auth/signup",
            { name, email, password },
            { silent: true }
        );
        return response.data;
    }

    async verifyOtp({ email, otp }) {
        const response = await apiClient.post(
            "/auth/verify-otp",
            { email, otp },
            { silent: true }
        );
        // Token is now in an HttpOnly cookie set by the server
        const { userId, name, email: userEmail } = response.data;
        setSessionActive(true);
        return { userId, name, email: userEmail };
    }

    async resendOtp(email) {
        const response = await apiClient.post(
            "/auth/resend-otp",
            { email },
            { silent: true }
        );
        return response.data;
    }

    async login({ email, password }) {
        const response = await apiClient.post(
            "/auth/login",
            { email, password },
            { silent: true }
        );
        const { userId, name, email: userEmail } = response.data;
        setSessionActive(true);
        return { userId, name, email: userEmail };
    }

    async getCurrentUser() {
        try {
            const response = await apiClient.get("/auth/me", { silent: true });
            const { userId, name, email } = response.data;
            setSessionActive(true);
            return { $id: userId, name, email };
        } catch (error) {
            return null;
        }
    }

    async forgotPassword(email) {
        const response = await apiClient.post("/auth/forgot-password", { email }, { silent: true });
        return response.data;
    }

    async resetPassword({ token, newPassword, confirmPassword }) {
        const response = await apiClient.post(
            "/auth/reset-password",
            { token, newPassword, confirmPassword },
            { silent: true }
        );
        return response.data;
    }

    async logout() {
        try {
            await apiClient.post("/auth/logout", null, { silent: true });
        } finally {
            setSessionActive(false);
        }
    }
}

const authService = new AuthService();
export default authService;