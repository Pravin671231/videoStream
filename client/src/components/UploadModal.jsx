import { useState } from "react";
import { FaTimes, FaCloudUploadAlt } from "react-icons/fa";
import useVideo from "../app/hook/useVideos";
import UploadProgress from "./UploadProgress";

const UploadModal = ({ onClose }) => {
  const { uploading, uploadVideoHandler, getVideos, loading } = useVideo();

  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    video: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      video: e.target.files?.[0] || null,
    }));
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.title.trim() || !formData.video) {
    alert("Please enter a title and select a video.");
    return;
  }

  const data = new FormData();

  data.append("title", formData.title.trim());
  data.append("description", formData.description);
  data.append("video", formData.video);

  try {
    const result = await uploadVideoHandler(data);

    console.log("Upload result:", result);

    if (result?.success) {
      setSuccess(true);

      // Fetch updated video list after successful upload
      await getVideos();

      setTimeout(() => {
        onClose();
      }, 1500);
    } else {
      throw new Error(result?.message || "Video upload failed");
    }

  } catch (error) {
    console.error(
      "Upload failed:",
      error.response?.data || error.message || error
    );

    alert(
      error.response?.data?.message ||
      error.message ||
      "Video upload failed. Please try again."
    );
  }
};


  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#202020] w-full max-w-lg rounded-2xl p-6"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Upload Video</h2>

          <button type="button" onClick={onClose} disabled={uploading}>
            <FaTimes className="text-xl text-gray-400" />
          </button>
        </div>

        {/* Upload Progress */}
        {uploading || success ? (
          <UploadProgress uploading={uploading} success={success} />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Video Title */}
            <div>
              <label className="block mb-2 text-sm">Video Title</label>

              <input
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter video title"
                required
                className="w-full bg-[#303030] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block mb-2 text-sm">Description</label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter video description"
                rows="4"
                className="w-full bg-[#303030] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500 resize-none"
              />
            </div>

            {/* Video File */}
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-600 rounded-xl p-8 cursor-pointer hover:border-red-500">
              <FaCloudUploadAlt className="text-5xl text-red-500 mb-3" />

              <span className="text-sm text-gray-300">
                {formData.video ? formData.video.name : "Choose video file"}
              </span>

              <input
                name="video"
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={uploading}
              className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold transition disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Add Video"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default UploadModal;
