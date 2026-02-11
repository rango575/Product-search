import { useState } from "react";

type SearchBoxProps = {
  onSearch: (query: string) => void;
  loading: boolean;
};

export default function SearchBox({ onSearch, loading }: SearchBoxProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = () => {
    if (!query) return;
    onSearch(query);
  };

  return (
    <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
      <h1 className="text-3xl font-extrabold text-gray-900 text-center mb-2">
        Product Intelligence Search
      </h1>

      <p className="text-gray-600 text-center mb-6">
        Identify, verify, and research products using names, images, or codes.
      </p>

      <input
        type="text"
        placeholder="Enter product name, SKU, or barcode"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <button
        onClick={handleSubmit}
        disabled={loading || !query}
        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
      >
        {loading ? "Searching..." : "Search Product"}
      </button>

      <div className="mt-6 text-center text-sm text-gray-500">
        Image, barcode & video search coming soon
      </div>
    </div>
  );
}
