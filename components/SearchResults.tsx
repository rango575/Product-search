import { ProductResult } from "@/types/product";

type SearchResultsProps = {
  results: ProductResult[];
};

export default function SearchResults({ results }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <p className="text-gray-500 mt-6 text-center">
        No results yet. Try searching for a product.
      </p>
    );
  }

  return (
    <div className="w-full max-w-lg mt-6 space-y-4">
      {results.map((product) => (
        <div
          key={product.id}
          className="flex items-center gap-4 bg-white p-4 rounded-xl shadow"
        >
          <div className="w-14 h-14 bg-gray-100 rounded flex items-center justify-center text-gray-400">
            IMG
          </div>

          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{product.name}</h3>
            <p className="text-sm text-gray-500">{product.brand}</p>
            <p className="text-xs text-indigo-600">{product.source}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
