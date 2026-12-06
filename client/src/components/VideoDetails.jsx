import { FaRegUserCircle, FaRegEye } from "react-icons/fa";

const VideoDetails = ({ video }) => {
  if (!video) return null;

  return (
    <div className="mt-5 space-y-4">

      <h2 className="text-xl md:text-2xl font-bold">
        {video.title}
      </h2>

      <div className="flex items-center gap-3">
        <FaRegUserCircle className="text-3xl text-gray-400" />

        <div>
          <p className="font-semibold">VideoStream Creator</p>
          <p className="text-xs text-gray-400">Content Creator</p>
        </div>
      </div>

      <div className="bg-[#202020] rounded-xl p-4">
        <div className="flex items-center gap-2 mb-3 text-sm text-gray-400">
          <FaRegEye />
          <span>Video Description</span>
        </div>

        <p className="text-gray-300 text-sm leading-6">
          {video.description}
        </p>
      </div>

    </div>
  );
};

export default VideoDetails;