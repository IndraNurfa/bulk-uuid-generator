"use client";

import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const MAX_PREVIEW_UUIDS = 100; // Limit for displaying UUIDs in the textarea
const MAX_GENERATION_QUANTITY = 100000; // Max UUIDs a user can request at once

export default function UuidGenerator() {
  const [quantity, setQuantity] = useState<number>(10);
  const [uuids, setUuids] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [copySuccess, setCopySuccess] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (copySuccess) {
      const timer = setTimeout(() => {
        setCopySuccess("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [copySuccess]);

  const generateUuids = async () => {
    setError("");
    setUuids([]); // Clear previous UUIDs
    setCopySuccess(""); // Clear previous copy success message

    if (quantity <= 0 || quantity > MAX_GENERATION_QUANTITY) {
      setError(`Please enter a number between 1 and ${MAX_GENERATION_QUANTITY}.`);
      return;
    }

    setLoading(true);
    // Simulate a slight delay for better UX on fast generations
    await new Promise((resolve) => setTimeout(resolve, 50));

    const generated: string[] = [];
    for (let i = 0; i < quantity; i++) {
      generated.push(uuidv4());
    }
    setUuids(generated);
    setLoading(false);
  };

  const copyUuids = async () => {
    if (uuids.length === 0) {
      setError("Generate UUIDs first to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(uuids.join("\n"));
      setCopySuccess("Copied to clipboard!");
      setError("");
    } catch (err) {
      setError("Failed to copy UUIDs. Please try again.");
      console.error("Error copying UUIDs:", err);
    }
  };

  const downloadUuids = (format: "txt" | "csv") => {
    if (uuids.length === 0) {
      setError("Generate UUIDs first to download.");
      return;
    }

    const filename = `uuids.${format}`;
    let content = "";

    if (format === "txt") {
      content = uuids.join("\n");
    } else if (format === "csv") {
      content = uuids.map((uuid) => `"${uuid}"`).join("\n"); // Enclose in quotes for CSV
    }

    const blob = new Blob([content], { type: `text/${format};charset=utf-8;` });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setError("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-200 font-sans">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-center leading-tight">
        Bulk UUID v4 Generator
      </h1>

      <div className="bg-white dark:bg-gray-800 shadow-xl rounded-lg p-6 md:p-8 max-w-lg w-full transform transition-all duration-300 hover:shadow-2xl">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
          <label htmlFor="quantity" className="text-lg font-medium sr-only">
            Number of UUIDs
          </label>
          <input
            id="quantity"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            min="1"
            max={MAX_GENERATION_QUANTITY}
            className="w-full md:w-auto flex-grow px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-50 text-lg"
            placeholder="Enter quantity"
            aria-label="Number of UUIDs to generate"
          />
          <button
            onClick={generateUuids}
            disabled={loading}
            className="w-full md:w-auto px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors duration-200 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Generating...
              </span>
            ) : (
              "Generate UUIDs"
            )}
          </button>
        </div>

        {error && (
          <p className="text-red-600 dark:text-red-400 mb-4 text-center font-medium">
            {error}
          </p>
        )}

        {uuids.length > 0 && (
          <div className="mt-4">
            <h2 className="text-xl font-semibold mb-3 text-center">
              Generated UUIDs ({uuids.length})
            </h2>
            <textarea
              readOnly
              value={uuids.slice(0, MAX_PREVIEW_UUIDS).join("\n")}
              rows={10}
              className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-50 font-mono text-sm resize-none focus:outline-none"
              placeholder="Your generated UUIDs will appear here."
              aria-label="Generated UUIDs preview"
            ></textarea>
            {uuids.length > MAX_PREVIEW_UUIDS && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 text-center">
                Displaying first {MAX_PREVIEW_UUIDS} of {uuids.length} UUIDs. Download to see all.
              </p>
            )}

            <div className="flex flex-col md:flex-row justify-center gap-3 mt-4">
              <button
                onClick={copyUuids}
                className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors duration-200 text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading || uuids.length === 0}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                  <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                </svg>
                Copy All
              </button>
              <button
                onClick={() => downloadUuids("txt")}
                className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors duration-200 text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading || uuids.length === 0}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M.03 8.35a.5.5 0 0 1 .58-.35l7.5 1.5a.5.5 0 0 1 .37.48V19a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V.5a.5.5 0 0 1 1 0V8l-7.5-1.5zM10 2.5V19a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V.5a.5.5 0 0 1 1 0V2.5zm9.97 7.65a.5.5 0 0 0-.58-.35l-7.5 1.5a.5.5 0 0 0-.37.48V19a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V.5a.5.5 0 0 0-1 0V8l7.5-1.5zM12 2.5V19a1 1 0 0 0-1 1h-6a1 1 0 0 0-1-1V.5a.5.5 0 0 0 1 0V2.5z"
                    clipRule="evenodd"
                  />
                </svg>
                Download TXT
              </button>
              <button
                onClick={() => downloadUuids("csv")}
                className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors duration-200 text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading || uuids.length === 0}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0-3a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0-3a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0-3a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                Download CSV
              </button>
            </div>
            {copySuccess && (
              <p className="mt-4 text-center text-green-600 dark:text-green-400 font-semibold animate-bounce">
                {copySuccess}
              </p>
            )}
          </div>
        )}
      </div>

      <p className="mt-8 text-gray-600 dark:text-gray-400 text-sm text-center">
        Powered by Next.js and UUID v4.
      </p>
    </div>
  );
}
