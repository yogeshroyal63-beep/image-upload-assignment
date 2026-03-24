import { useState, useEffect } from "react";

function ImageUpload({ onUpload }) {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [error, setError] = useState("");

  // ✅ Validate file
  const validateFile = (file) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    const maxSize = 5 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
      return "Only JPG, PNG, WEBP, GIF allowed";
    }

    if (file.size > maxSize) {
      return `File too large (${(file.size / (1024 * 1024)).toFixed(
        2
      )} MB). Max is 5MB`;
    }

    return null;
  };

  // ✅ Handle file selection
  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (!selectedFiles.length) return;

    setError("");

    const validFiles = [];
    const previewUrls = [];

    for (let file of selectedFiles) {
      const err = validateFile(file);
      if (err) {
        setError(err);
        return;
      }

      validFiles.push(file);
      previewUrls.push(URL.createObjectURL(file));
    }

    // 🔥 Cleanup old previews
    previews.forEach((url) => URL.revokeObjectURL(url));

    setFiles(validFiles);
    setPreviews(previewUrls);
  };

  // ✅ Cleanup memory
  useEffect(() => {
    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  // ✅ Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!files.length) {
      setError("Please select at least one image");
      return;
    }

    const formData = new FormData();

    files.forEach((file) => {
      formData.append("images", file);
    });

    onUpload(formData);
  };

  return (
    <div className="flex justify-center mt-10">
      <form
        onSubmit={handleSubmit}
        className="p-4 bg-white rounded-xl shadow w-80"
      >
        {/* Input */}
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleFileChange}
          className="mb-3 text-sm"
        />

        {/* Error */}
        {error && (
          <p className="text-red-500 text-sm mb-2">{error}</p>
        )}

        {/* ✅ FIXED SMALL PREVIEW (IMPORTANT PART) */}
        {previews.length > 0 && (
          <div className="flex flex-wrap gap-2 max-w-xs">
            {previews.map((src, i) => (
              <div
                key={i}
                className="w-16 h-16 rounded-lg overflow-hidden border bg-gray-100"
              >
                <img
                  src={src}
                  alt="preview"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {/* Button */}
        <button
          type="submit"
          disabled={!files.length || !!error}
          className={`w-full mt-4 py-2 rounded text-white ${
            !files.length || error
              ? "bg-gray-400"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          Upload Images
        </button>
      </form>
    </div>
  );
}

export default ImageUpload;

// asdfghjklqwertyui