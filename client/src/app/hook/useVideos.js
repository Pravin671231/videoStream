import { useCallback } from "react";
import { fetchVideos, uploadVideo } from "../../features/videosThunk";
import { useDispatch, useSelector } from "react-redux";
import { getVideoStreamURL } from "../../services/videoService";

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

 const getStreamUrl = useCallback((videoId) => {
    return getVideoStreamURL(videoId);
  }, []);


  return {
    data,
    loading,
    error,

    getVideos,
    uploading,
    uploadVideoHandler,
    getStreamUrl
   
  };
};

export default useVideo;
