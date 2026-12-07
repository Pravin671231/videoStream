import api from "./api";

export const uploadVideoAPI = async (formData) => {
  const res = await api.post("videos/upload", formData);
  return res.data;
};

export const getAllVideosAPI = async () => {
  const res = await api.get("/videos");
  return res.data.data;
};

export const getVideoStreamURL = (videoId) => {
  return api.getUri({
    url: `/videos/${videoId}/stream`,
  });
};
