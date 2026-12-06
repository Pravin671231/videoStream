import { useEffect, useState } from "react";
import { ImSpinner8 } from "react-icons/im";
import { FaCheckCircle } from "react-icons/fa";

const UploadProgress = ({ uploading, success }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!uploading && !success) {
      setProgress(0);
      return;
    }

    if (success) {
      setProgress(100);
      return;
    }

    if (!uploading) return;

    let timer;

    setProgress((prev) => Math.max(prev, 0));

    const fastInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 80) {
          clearInterval(fastInterval);
          return 80;
        }
        return Math.min(prev + 4, 80);
      });
    }, 100);

    return () => {
      clearInterval(fastInterval);
      clearInterval(timer);
    };
  }, [uploading, success]);

  useEffect(() => {
    if (!uploading || progress < 80) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return 95;
        return Math.min(prev + 1, 95);
      });
    }, 700);

    return () => clearInterval(timer);
  }, [uploading, progress >= 80]);

  if (!uploading && !success) return null;

  return (
    <div className="bg-[#303030] rounded-xl p-5 flex flex-col items-center gap-4">
      <div className="relative w-28 h-28 flex items-center justify-center">
        <svg className="absolute w-full h-full -rotate-90">
          <circle
            cx="56"
            cy="56"
            r="48"
            stroke="#4B5563"
            strokeWidth="7"
            fill="none"
          />

          <circle
            cx="56"
            cy="56"
            r="48"
            stroke="#EF4444"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={301.6}
            strokeDashoffset={301.6 - (301.6 * progress) / 100}
            className="transition-all duration-500"
          />
        </svg>

        <div className="flex flex-col items-center">
          {success ? (
            <FaCheckCircle className="text-green-500 text-2xl" />
          ) : (
            <ImSpinner8 className="animate-spin text-red-500 text-xl" />
          )}

          <span className="text-xl font-bold mt-1">{progress}%</span>
        </div>
      </div>

      <div className="text-center">
        <p className="font-semibold">
          {success ? "Upload Complete!" : "Uploading your video..."}
        </p>

        <p className="text-xs text-gray-400 mt-1">
          {success
            ? "Your video was uploaded successfully."
            : progress < 80
              ? "Preparing your video..."
              : "Almost there! Processing your upload..."}
        </p>
      </div>
    </div>
  );
};

export default UploadProgress;
