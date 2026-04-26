import axiosClient from "./axiosClient";

const AuthAPI = {
    login: (data) => {
        const url = "/api/v1/auth/signin";
        return axiosClient.post(url, data);
    },
    register: (data) => {
        const url = "/api/v1/auth/signup";
        return axiosClient.post(url, data);
    }
};

export default AuthAPI;
