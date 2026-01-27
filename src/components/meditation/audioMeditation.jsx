// import { useNavigate } from "react-router-dom";

// const MeditationAudio = () => {
//   const navigate = useNavigate();

//   return (
//     <div>
//       <h2 className="text-xl font-semibold mb-4">Audio Meditation</h2>

//       <audio controls className="w-full mb-6">
//         <source src="/sample-audio.mp3" type="audio/mpeg" />
//       </audio>

//       <button
//         onClick={() => navigate("/dashboard/meditation/save")}
//         className="px-6 py-2 bg-[#44329E] text-white rounded-lg"
//       >
//         Save Meditation
//       </button>
//     </div>
//   );
// };

// export default MeditationAudio;

import { useNavigate } from "react-router-dom";
import { useState } from "react";

const breathingAudios = [
  {
    id: 1,
    title: "Letting Go – Breathing Meditation (Tara Brach)",
    src: "https://traffic.libsyn.com/secure/tarabrach/2013-01-09-Guided-Meditation-TaraBrach.mp3",
  },
  {
    id: 2,
    title: "Calming the Breath – Tara Brach",
    src: "https://traffic.libsyn.com/secure/tarabrach/2015-12-09-Meditation-Calming-and-Opening-14min-TaraBrach.mp3",
  },
  {
    id: 3,
    title: "Deep Breathing for Relaxation",
    src: "https://www.youtube.com/watch?v=ZToicYcHIOU",
  },
];

const MeditationAudio = () => {
  const navigate = useNavigate();
  const [selectedAudio, setSelectedAudio] = useState(breathingAudios[0]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">
        Breathing & Letting Go Meditation
      </h2>

      {/* AUDIO PLAYER */}
      <audio
        key={selectedAudio.src}
        controls
        className="w-full mb-4"
      >
        <source src={selectedAudio.src} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      {/* AUDIO LIST */}
      <div className="space-y-2">
        {breathingAudios.map((audio) => (
          <button
            key={audio.id}
            onClick={() => setSelectedAudio(audio)}
            className={`w-full text-left px-4 py-2 rounded border ${
              selectedAudio.id === audio.id
                ? "bg-[#44329E] text-white"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            🌬️ {audio.title}
          </button>
        ))}
      </div>

      <button
        onClick={() => navigate("/dashboard/meditation/save")}
        className="mt-6 px-6 py-2 bg-[#44329E] text-white rounded-lg"
      >
        Save Meditation
      </button>
    </div>
  );
};

export default MeditationAudio;
