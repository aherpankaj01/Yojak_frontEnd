import axios from "axios";
import getErrorMessage from "../utils/getErrorMessage";
import { showError } from "../utils/toast";

let sessionActive = false;
export const setSessionActive = (value) => {
    sessionActive = value;
};

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 60000,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
    },
});

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const url = (error.config && error.config.url) || "";
        const status = error.response && error.response.status;
        const isAuthCall =
            url.includes("/auth/login") || url.includes("/auth/signup");

        let message = getErrorMessage(error);

        if (status === 401 && !isAuthCall) {
            if (sessionActive && !url.includes("/auth/me")) {
                message = "Your session has expired. Please log in again.";
            }
            sessionActive = false;
        }

        error.message = message;

        if (!(error.config && error.config.silent)) {
            showError(message);
        }

        return Promise.reject(error);
    }
);

export default apiClient;