import ImageUpload from "../components/ImageUpload";

function CreatePost() {
  const handleUpload = (formData) => {
    console.log("File from FormData:", formData.get("image"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div>
        <h1 className="text-2xl font-bold mb-4 text-center">
          Create Post
        </h1>

        <ImageUpload onUpload={handleUpload} />
      </div>
    </div>
  );
}

export default CreatePost;