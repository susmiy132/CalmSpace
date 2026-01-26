const MeditationSaved = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Meditation</h2>

      <div className="flex items-center gap-4 border p-4 rounded">
        <img
          src="https://images.unsplash.com/photo-1506126613408-eca07ce68773"
          className="w-[80px] rounded"
        />

        <div className="flex-1">
          <p className="font-medium">Video Meditation</p>
          <p className="text-sm text-gray-500">Description</p>
        </div>

        <button className="px-4 py-1 bg-gray-200 rounded">
          Edit
        </button>
      </div>
    </div>
  );
};

export default MeditationSaved;
