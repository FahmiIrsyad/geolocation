import React, { useEffect, useState } from "react";
import { useLocations } from "../context/LocationsContext.jsx";

const UploadPage = () => {
  const { addBulkLocations } = useLocations();
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!message) {
      return undefined;
    }
    const timer = setTimeout(() => setMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  const handleChange = (event) => {
    setFile(event.target.files?.[0] || null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!file) {
      setMessage({ type: "error", text: "Please select a ZIP file" });
      return;
    }

    setSubmitting(true);
    try {
      await addBulkLocations(file);
      setMessage({ type: "success", text: "Upload successful. Locations added." });
      setFile(null);
      event.target.reset();
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Invalid ZIP file"
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-display">File Upload</h2>
        <p className="text-ink/60">
          Upload a ZIP with a single TXT file (Name, Latitude, Longitude).
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
        <form
          onSubmit={handleSubmit}
          className="card-glow rounded-2xl p-6 space-y-4 animate-rise"
        >
          <div>
            <label className="text-sm font-medium" htmlFor="file">
              ZIP file
            </label>
            <input
              id="file"
              type="file"
              accept=".zip"
              onChange={handleChange}
              className="mt-2 block w-full text-sm text-ink file:mr-4 file:rounded-lg file:border-0 file:bg-ink file:px-4 file:py-2 file:text-sand file:cursor-pointer"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-ink text-sand py-2 font-semibold hover:bg-ink/90 transition"
            disabled={submitting}
          >
            {submitting ? "Uploading..." : "Upload ZIP"}
          </button>
          <p className="text-sm text-ink/60">
            Ensure the ZIP contains exactly one .txt file with rows like:
            <span className="block mt-1 font-mono text-xs text-ink/70">
              Suria KLCC,3.157324409,101.7121981
            </span>
          </p>
        </form>

        <div className="card-glow rounded-2xl p-6 animate-rise">
          <h3 className="text-lg font-semibold mb-3">Upload tips</h3>
          <ul className="space-y-2 text-sm text-ink/70">
            <li>Only one ZIP file at a time.</li>
            <li>ZIP must contain exactly one .txt file.</li>
            <li>Each line must be Name, Latitude, Longitude.</li>
            <li>Successful uploads update your map immediately.</li>
          </ul>
        </div>
      </div>

      {message && (
        <div
          className={`fixed bottom-6 right-6 px-5 py-3 rounded-xl shadow-lg text-sm ${
            message.type === "success"
              ? "bg-emerald-600 text-white"
              : "bg-ember text-sand"
          }`}
        >
          {message.text}
        </div>
      )}
    </div>
  );
};

export default UploadPage;
