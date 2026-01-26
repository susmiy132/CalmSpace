const SavedMeditation = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Meditation</h2>

      <h3 className="font-medium mb-3">Video Meditation</h3>

      <div className="bg-gray-100 p-4 rounded-lg flex gap-4 items-start">
        
        {/* Thumbnail */}
        <img
          src="https://images.unsplash.com/photo-1506126613408-eca07ce68773"
          className="w-[80px] rounded-md"
        />

        {/* Description */}
        <div className="flex-1">
          <p className="font-medium mb-2">Description</p>
          <p className="text-sm text-gray-700 leading-relaxed">
            Guided video meditation to help you relax, breathe deeply, and bring
            calmness to your mind and body.
          </p>
        </div>

        {/* Edit Button */}
        <button className="px-3 py-1 bg-red-600 text-sm rounded">
          Delete
        </button>
      </div>
      
    </div>
  );
};

export default SavedMeditation;
