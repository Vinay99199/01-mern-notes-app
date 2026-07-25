import axios from "axios";

const API = "http://localhost:5000/notes";

export const getNotes = () => {
    return axios.get(API);
};

export const createNote = (note) => {
    return axios.post(API, note);
};

export const updateNote = (id, note) => {
    return axios.put(`${API}/${id}`, note);
};

export const deleteNote = (id) => {
    return axios.delete(`${API}/${id}`);
};