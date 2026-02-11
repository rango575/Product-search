import Head from "next/head";
import { useState } from "react";
import SearchBox from "../components/SearchBox_temp";
import SearchResults from "../components/SearchResults";
import { ProductResult } from "../types/product";
import ImageSearch from "../components/ImageSearch";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ProductResult[]>([]);

const handleSearch = async (query: string) => {
  setLoading(true);

  try {
    const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    setResults(data);
  } catch (err) {
    console.error("Search failed", err);
  } finally {
    setLoading(false);
  }


    
  };

  return (
    <>
      <Head>
        <title>Product Intelligence Search</title>
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex flex-col items-center justify-center px-4">
        <SearchBox onSearch={handleSearch} loading={loading} />
        <SearchResults results={results} />
        <ImageSearch onResults={setResults} />

      </main>
    </>
  );
};
