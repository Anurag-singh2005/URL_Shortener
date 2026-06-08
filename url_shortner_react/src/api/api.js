import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("JWT_TOKEN");
        if (token) {
            let cleanToken = token;
            if (token.startsWith('"') && token.endsWith('"')) {
                try {
                    cleanToken = JSON.parse(token);
                } catch (e) {
                    cleanToken = token;
                }
            }
            config.headers.Authorization = `Bearer ${cleanToken}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;