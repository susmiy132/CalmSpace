

import { useParams, useNavigate } from "react-router-dom";

const MeditationDetails = () => {
  const { type } = useParams();
  const navigate = useNavigate();

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">
        {type === "video" ? "Tara Brach Guided Meditation" : "Tara Brach Guided Audio"}
      </h2>

      {type === "video" ? (
        <div className="w-full max-w-xl aspect-video mx-auto">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/i4SKC1iuZ90"
            title="Guided Meditation Relaxing With Life - Tara Brach"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      ) : (
        <audio controls className="w-full my-4">
          <source
            src="https://traffic.libsyn.com/secure/tarabrach/2015-12-09-Meditation-Calming-and-Opening-14min-TaraBrach.mp3"
            type="audio/mpeg"
          />
          Your browser does not support the audio element.
        </audio>
      )}

      <p className="mt-4 text-gray-600">
        Sit comfortably and follow the guidance in this meditation session.
      </p>

      <button
        onClick={() => navigate(`/dashboard/meditation/saved`)}
        className="mt-6 bg-[#44329E] text-white px-6 py-2 rounded"
      >
        Save
      </button>
    </div>
  );
};

export default MeditationDetails;

