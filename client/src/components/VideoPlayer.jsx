import React from "react";
import { FaPlayCircle } from "react-icons/fa";

const VideoPlayer = ({ video }) => {
  return (
    <div className="w-full aspect-video bg-[#202020] rounded-xl overflow-hidden relative">
      {video?.videoUrl ? (
        <video
          key={video.id}
          src={video.videoUrl}
          controls
          className="w-full h-full object-contain"
        />
      ) : (
        <>
          {video?.thumbnail && (
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover opacity-70"
            />
          )}

          <div className="absolute inset-0 flex items-center justify-center">
            <FaPlayCircle className="text-6xl md:text-8xl text-white drop-shadow-lg" />
          </div>
          <div className="absolute bottom-4 left-4">
            <p className="bg-black/60 px-3 py-2 rounded-lg text-sm">
              Video Preview
            </p>
          </div>
        </>
      )}
    </div>
  );
};
export default VideoPlayer;
