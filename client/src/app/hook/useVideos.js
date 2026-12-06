import { useCallback } from "react";
import { fetchVideos, uploadVideo } from "../../features/videosThunk";
import { useDispatch, useSelector } from "react-redux";

const useVideo = () => {
  const dispatch = useDispatch();

  const { loading, error, data, uploading } = useSelector(
    (state) => state.videos,
  );

  const uploadVideoHandler = (formData) => {
    return dispatch(uploadVideo(formData)).unwrap();
  };
  // Fetch all videos
  const getVideos = useCallback(() => {
    return dispatch(fetchVideos()).unwrap();
  }, [dispatch]);

  //   // Upload video
  //   const addVideo = (formData) => {
  //     return dispatch(uploadVideo(formData));
  //   };

  //   // Select video
  //   const selectVideo = (video) => {
  //     dispatch(setSelectedVideo(video));
  //   };

  //   // Clear selected video
  //   const resetSelectedVideo = () => {
  //     dispatch(clearSelectedVideo());
  //   };

  //   // Clear error
  //   const resetError = () => {
  //     dispatch(clearVideoError());
  //   };

  return {
    data,
    // selectedVideo,
    loading,
    // uploading,
    error,

    getVideos,
    uploading,
    uploadVideoHandler,
    // addVideo,
    // selectVideo,
    // resetSelectedVideo,
    // resetError,
  };
};

export default useVideo;
