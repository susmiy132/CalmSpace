import { useNavigate } from "react-router-dom";

const MeditationAudio = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Audio Meditation</h2>

      <audio controls className="w-full mb-6">
        <source src="/sample-audio.mp3" type="audio/mpeg" />
      </audio>

      <button
        onClick={() => navigate("/dashboard/meditation/save")}
        className="px-6 py-2 bg-[#44329E] text-white rounded-lg"
      >
        Save Meditation
      </button>
    </div>
  );
};

export default MeditationAudio;
