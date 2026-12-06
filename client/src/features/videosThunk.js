import { createAsyncThunk } from "@reduxjs/toolkit";
import { getAllVideosAPI, uploadVideoAPI } from "../services/videoService";

export const fetchVideos = createAsyncThunk(
  "videos/fetchVideos",
  async (_, { rejectWithValue }) => {
    try {
      const data = await getAllVideosAPI();
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch videos",
      );
    }
  },
);

export const uploadVideo = createAsyncThunk(
  "videos/upload",
  async (formData, { rejectWithValue }) => {
    try {
      const data = await uploadVideoAPI(formData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Video upload failed",
      );
    }
  },
);
