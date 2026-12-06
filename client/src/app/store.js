import { configureStore } from "@reduxjs/toolkit";
import videosReducer from "../features/videosSlice";

const store = configureStore({
  reducer: {
    // Add your reducers here
    videos: videosReducer,
  },
});

export default store;
