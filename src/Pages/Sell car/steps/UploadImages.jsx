function UploadImages({ formData, setFormData }) {
  const handleCoverImage = (e) => {
    setFormData({
      ...formData,
      coverImage: e.target.files[0],
    });
  };

  const handleCarImages = (e) => {
    setFormData({
      ...formData,
      carImages: [...e.target.files],
    });
  };

  return (
    <div className="flex flex-col gap-6">
      
      
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">
          Add Cover Image<span className="text-red-500">*</span>
        </label>

        <div className="border border-gray-300 rounded p-6 text-center">
          <input
            type="file"
            id="coverImage"
            className="hidden"
            onChange={handleCoverImage}
          />

          <label
            htmlFor="coverImage"
            className="cursor-pointer flex flex-col items-center gap-2"
          >
            <span className="text-gray-600 text-sm">
              Click to upload image
            </span>

            <span className="px-4 py-1 border border-blue-500 text-blue-600 rounded text-sm">
              Browse File
            </span>
          </label>
        </div>
      </div>

      
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">
          Upload Car Image<span className="text-red-500">*</span>
        </label>

        <div className="border border-gray-300 rounded p-6 text-center">
          <input
            type="file"
            multiple
            id="carImages"
            className="hidden"
            onChange={handleCarImages}
          />

          <label
            htmlFor="carImages"
            className="cursor-pointer flex flex-col items-center gap-2"
          >
            <span className="text-gray-600 text-sm">
              Click to upload image
            </span>

            <span className="px-4 py-1 border border-blue-500 text-blue-600 rounded text-sm">
              Browse File
            </span>
          </label>
        </div>
      </div>

      
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">
          Description<span className="text-red-500">*</span>
        </label>

        <textarea
          rows="4"
          placeholder="Description"
          className="w-full border border-gray-300 rounded px-4 py-2
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={formData.description || ""}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
      </div>
    </div>
  );
}

export default UploadImages;
