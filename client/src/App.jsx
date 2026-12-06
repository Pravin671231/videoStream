import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import VideoPlayer from "./components/VideoPlayer";
import VideoDetails from "./components/VideoDetails";
import VideoGrid from "./components/VideoGrid";
import UploadModal from "./components/UploadModal";

import initialVideos from "./data/videos";
import useVideo from "./app/hook/useVideos";

const App = () => {
  const { data, getVideos } = useVideo();

  useEffect(() => {
    getVideos();
  }, []);

  const [videos, setVideos] = useState([]);

  console.log("video", videos);

  console.log("data[0]", data[0]);

  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showModal, setShowModal] = useState(false);
console.log("select",selectedVideo);

  useEffect(() => {
    if (data && data.length > 0) {
      setVideos(data);
      setSelectedVideo(data[0]);
    }
  }, [data]);

  const handleUpload = (newVideo) => {
    setVideos((prev) => [newVideo, ...prev]);
    setSelectedVideo(newVideo);
    setShowModal(false);
  };

  const handleVideoSelect = (video) => {
    setSelectedVideo(video);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      <Navbar onUploadClick={() => setShowModal(true)} />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <VideoPlayer video={selectedVideo} />

        <VideoDetails video={selectedVideo} />

        <VideoGrid
          videos={videos}
          selectedVideo={selectedVideo}
          onVideoSelect={handleVideoSelect}
        />
      </main>

      {showModal && (
        <UploadModal
          onClose={() => setShowModal(false)}
          onUpload={handleUpload}
        />
      )}
    </div>
  );
};

export default App;
