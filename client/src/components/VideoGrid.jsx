import VideoCard from "./VideoCard";
 
const VideoGrid = ({ videos, selectedVideo, onVideoSelect }) => {


  return (
    <section className="mt-10">

      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold">
          Recommended Videos
        </h2>

        <span className="text-sm text-gray-400">
          {videos.length} videos
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {videos.map((video) => (
          <VideoCard
            key={video._id}
            video={video}
            active={selectedVideo?._id === video._id}
            onClick={() => onVideoSelect(video)}
          />
        ))}

      </div>

    </section>
  );
};

export default VideoGrid;