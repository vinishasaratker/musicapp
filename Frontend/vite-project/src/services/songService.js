import API from "./api";

// Get all songs
export const getAllSongs = async () => {
    const response = await API.get("/songs");
    return response.data;
};

// Add new song
export const addSong = async (song) => {
    const response = await API.post("/songs", song);
    return response.data;
};

// Delete song
export const deleteSong = async (id) => {
    const response = await API.delete(`/songs/${id}`);
    return response.data;
};
export const toggleLike = async (id) => {
    const response = await API.put(`/songs/${id}/like`);
    return response.data;
};