import { useState } from "react";

type Props = {
  onResults: (results: any[]) => void;
};

export default function ImageSearch({ onResults }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Select an image first");

    const formData = new FormData();
    formData.append("image", file);

    setLoading(true);
    const res = await fetch("/api/image-search", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    onResults(data);
    setLoading(false);
  };

  return (
    <div className="mt-6 p-4 bg-white rounded shadow">
      <h3 className="font-semibold mb-2">Search by Image</h3>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />
      <button
        onClick={handleUpload}
        className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded"
      >
        {loading ? "Searching..." : "Search Image"}
      </button>
    </div>
  );
}
