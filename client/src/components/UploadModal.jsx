import { useState } from "react";
import { FaTimes, FaCloudUploadAlt } from "react-icons/fa";

const UploadModal = ({ onClose, onUpload }) => {
  console.log(onClose,);
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !file) {
      alert("Please fill all fields");
      return;
    }

    onUpload({
      id: Date.now(),
      title,
      description,
      thumbnail: URL.createObjectURL(file),
      videoUrl: URL.createObjectURL(file),
    });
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

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Upload Video</h2>

          <button onClick={onClose}>
            <FaTimes className="text-xl text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block mb-2 text-sm">
              Video Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter video title"
              className="w-full bg-[#303030] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter video description"
              rows="4"
              className="w-full bg-[#303030] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500 resize-none"
            />
          </div>

          <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-600 rounded-xl p-8 cursor-pointer hover:border-red-500">

            <FaCloudUploadAlt className="text-5xl text-red-500 mb-3" />

            <span className="text-sm text-gray-300">
              {file ? file.name : "Choose video file"}
            </span>

            <input
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => setFile(e.target.files[0] || null)}
            />

          </label>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold transition"
          >
            Add Video
          </button>

        </form>

      </div>
    </div>
  );
};

export default UploadModal;