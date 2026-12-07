
import React from "react";
import { FaPlayCircle } from "react-icons/fa";
import useVideo from "../app/hook/useVideos";

const VideoPlayer = ({ video }) => {
  const { getStreamUrl } = useVideo();

  return (
    <div className="w-full aspect-video bg-[#202020] rounded-xl overflow-hidden relative">

      {video ? (
        <video
          key={video._id}
          src={getStreamUrl(video._id)}
          controls
          autoPlay
          preload="metadata"
          className="w-full h-full object-contain"
        />
      ) : (
        <>
          <div className="absolute inset-0 flex items-center justify-center">
            <FaPlayCircle className="text-6xl md:text-8xl text-white drop-shadow-lg" />
          </div>

          <div className="absolute bottom-4 left-4">
            <p className="bg-black/60 px-3 py-2 rounded-lg text-sm">
              Select a video to play
            </p>
          </div>
        </>
      )}

    </div>
  );
};

export default VideoPlayer;
