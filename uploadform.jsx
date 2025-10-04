// src/components/UploadForm.jsx
import React, { useState } from "react";

const UploadForm = ({ onUpload }) => {
  const [file, setFile] = useState(null);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!file) return alert("Upload JSON file");
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = JSON.parse(evt.target.result);
        onUpload(data);
      } catch (err) {
        alert("Invalid file format");
      }
    };
    reader.readAsText(file);
  };

  return (
    <section className="w-full bg-indigo-50 py-20 px-6 md:px-20 flex flex-col items-center">
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">
        Upload Participant List
      </h2>
      <form
        className="flex flex-col md:flex-row gap-4 w-full max-w-2xl items-center"
        onSubmit={handleUpload}
      >
        <input
          type="file"
          accept=".json"
          onChange={(e) => setFile(e.target.files[0])}
          className="border-2 border-indigo-300 rounded-md p-3 w-full md:w-auto shadow-md hover:shadow-lg transition"
        />
        <button
          type="submit"
          className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 shadow-md hover:shadow-lg transition w-full md:w-auto"
        >
          Upload Participants
        </button>
      </form>
      <p className="text-gray-600 mt-4 text-center">
        Upload a JSON file containing participant details to generate certificates.
      </p>
    </section>
  );
};

export default UploadForm;
