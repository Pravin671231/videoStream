import { createSlice } from "@reduxjs/toolkit";
import { fetchVideos, uploadVideo } from "./videosThunk";

const initialState = {
  //  selectedVideo: null,
  loading: false,
  uploading: false,
  error: null,
  data: [],
};

const videoSlice = createSlice({
  name: "videos",
  initialState,

  extraReducers: (builder) => {
    builder
      .addCase(fetchVideos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVideos.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchVideos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
    //   upload video
    builder
      .addCase(uploadVideo.pending, (state) => {
        state.uploading = true;
        state.error = null;
      })
      .addCase(uploadVideo.fulfilled, (state, action) => {
        state.uploading = false;
      })
      .addCase(uploadVideo.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.payload;
      });
  },
});

export default videoSlice.reducer;
