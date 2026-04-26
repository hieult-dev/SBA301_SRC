import axiosClient from "./axiosClient";

// TODO [EXAM] QUAN TRỌNG NHẤT: BẠN PHẢI THAY ĐƯỜNG DẪN /api/shoes DƯỚI ĐÂY THÀNH ĐƯỜNG DẪN ENDPOINT ĐÚNG TRONG ĐỀ BÀI (Ví dụ: /api/product)
const RESOURCE = "/api/restaurants";

const RestaurantsAPI = {
    getAll(params = {}) {
        return axiosClient.get(RESOURCE, { params });
    },

    search(params = {}) {
        return axiosClient.get(`${RESOURCE}/search`, { params });
    },

    getById(id) {
        return axiosClient.get(`${RESOURCE}/${id}`);
    },

    create(data) {
        return axiosClient.post(RESOURCE, data);
    },

    update(id, data) {
        return axiosClient.put(`${RESOURCE}/${id}`, data);
    },

    remove(id) {
        return axiosClient.delete(`${RESOURCE}/${id}`);
    },
};

export default RestaurantsAPI;
