import { useState } from "react";
import { Upload } from "lucide-react";

function UploadProof() {
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }
    alert("Proof uploaded successfully! (Demo)");
  };

  return (
    <div className="p-8 min-h-screen bg-gradient-to-r from-green-100 to-emerald-200">
      <h2 className="text-3xl font-extrabold text-green-800 mb-6 flex items-center gap-2">
        📤 Upload Proof
      </h2>

      <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center hover:scale-105 transform transition">
        <img
          src="https://undraw.co/api/illustrations/upload?style=flat"
          alt="Upload"
          className="w-48 h-48 mb-4"
        />
        <input
          type="file"
          className="mb-4 border rounded p-2 w-full"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button
          onClick={handleUpload}
          className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-2xl shadow hover:bg-green-700 transition transform hover:scale-105"
        >
          <Upload className="w-5 h-5" /> Upload
        </button>
      </div>
    </div>
  );
}

export default UploadProof;
