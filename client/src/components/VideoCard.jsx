import { FaPlayCircle } from "react-icons/fa";
const thumbnail= "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800"


const VideoCard = ({ video, onClick, active }) => {
  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer rounded-xl overflow-hidden bg-[#181818] transition hover:bg-[#252525] ${
        active ? "ring-2 ring-red-500" : ""
      }`}
    >

      <div className="relative aspect-video overflow-hidden">

        <img
          src={thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />

        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
          <FaPlayCircle className="text-5xl text-white" />
        </div>

      </div>

      <div className="p-3">
        <h3 className="font-semibold text-sm md:text-base line-clamp-2">
          {video.title}
        </h3>

        <p className="text-gray-400 text-xs mt-2 line-clamp-2">
          {video.description}
        </p>
      </div>

    </div>
  );
};

export default VideoCard;