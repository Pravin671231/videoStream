import { FaPlay, FaPlus } from "react-icons/fa";

const Navbar = ({onUploadClick}) => {
  return (
    <nav className="bg-[#181818] border-b border-gray-800 px-5 md:px-10 py-4 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-red-600 p-3 rounded-xl">
            <FaPlay className="text-white" />
          </div>

          <h1 className="text-xl md:text-2xl font-bold">
            Video<span className="text-red-500">Stream</span>
          </h1>
        </div>

        <button onClick={onUploadClick} className="flex items-center gap-2bg-red-600 hover:bg-red-700 px-4 py-2.5 rounded-full font-semibold transition">
          <FaPlus />
          Upload
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
