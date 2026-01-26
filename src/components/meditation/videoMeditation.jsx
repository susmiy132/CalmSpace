import { useNavigate } from "react-router-dom";

const MeditationVideo = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Video Meditation</h2>

      <div className="flex gap-6">
        <img
          src="https://images.unsplash.com/photo-1506126613408-eca07ce68773"
          className="w-[260px] rounded-lg"
        />

        <p className="text-gray-700">
          Sit comfortably and close your eyes, letting your shoulders drop as
          you take a slow, deep breath in through your nose...
        </p>
      </div>

      <div className="mt-6 flex gap-4">
        <button className="px-4 py-2 bg-gray-200 rounded">
          Play
        </button>

        <button
          onClick={() => navigate("/dashboard/meditation/saved")}
          className="px-4 py-2 bg-[#44329E] text-white rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default MeditationVideo;
