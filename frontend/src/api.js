import axios from "axios";

export const uploadFile = (file) => {
    const formData = new FormData();
    formData.append("file", file);

    return axios.post("http://localhost:3001/upload", formData);
};