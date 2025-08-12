"use client";

import { useState, useEffect } from "react";
import Image from 'next/image';
import { PlaceholdersAndVanishInput } from "@/app/components/ui/searchBar";

export default function PlaceholdersAndVanishInputDemo() {
  const placeholders = [
    "What's trending in summer fashion?",
    "Find the perfect outfit for a date night",
    "Show me celebrity-inspired streetwear",
    "Best color combinations for office wear",
    "Suggest winter layering ideas",
  ];

  const [submitted, setSubmitted] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };


  const fetchImage = async (clothUrl: string) => {
  if (!userFile) {
    alert("Please upload your picture first.");
    return;
  }

  setLoading(true);
  setError(null);

  try {
    const formData = new FormData();

    // Fetch the cloth image file from its URL
    const clothBlob = await fetch(clothUrl).then(res => res.blob());
    const clothFile = new File([clothBlob], "cloth.jpg", { type: clothBlob.type });

    formData.append("cloth", clothFile);
    formData.append("user", userFile);

    const response = await fetch("/api/image-proxy", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) throw new Error("Failed to fetch VTON image.");

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    setImageUrl(url);
  } catch (err) {
    setError(err instanceof Error ? err.message : "An unknown error occurred.");
  } finally {
    setLoading(false);
  }
};

const [userFile, setUserFile] = useState<File | null>(null);

const handleUserFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  if (e.target.files && e.target.files[0]) {
    setUserFile(e.target.files[0]);
  }
};



  const handleSimilarSearch = async (imageUrl: string) => {
    try {
      console.log("button clicked")
      const formData = new FormData();
      const hi = "hi"
      formData.append("image_url", imageUrl);
      formData.append("hi", hi)
      formData.forEach((value, key) => {
        console.log(`${key}: ${value}`);
      })

      const res = await fetch("http://localhost:8000/similar-search", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("Similar search results:", data);
      console.log("Recommendations:", data.result); 
      setRecommendations(data.result || []);
      setSubmitted(true);
    } catch (error) {
      console.error("Error fetching similar search:", error);
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: searchQuery }),
      });

      const data = await res.json();
      console.log("Response from backend:", data.result);
      setRecommendations(data.result || []);
      setSubmitted(true);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ RETURN is inside the function now
  return (
    <div className="min-h-screen flex flex-col items-center px-4 bg-amber-50 pt-12">
      <h2 className="mb-8 text-xl ml-0 text-center sm:text-5xl dark:text-[#a00a11] text-[#a00a11]">
        Get Personalized Recommendations
      </h2>
    <input
  type="file"
  accept="image/*"
  onChange={handleUserFileChange}
  className="mb-4"
/>

      {/* Search Bar */}
      <PlaceholdersAndVanishInput
        placeholders={placeholders}
        onChange={handleChange}
        onSubmit={onSubmit}
      />

      {/* Loading */}
      {loading && <p className="mt-6 text-gray-600">Loading recommendations...</p>}

      {/* AI Recommendations */}
      {submitted && !loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {recommendations.map((item, idx) => (
            <div
              key={idx}
              className="bg-amber-50 shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <img
                src={item.image_file}
                alt={item.title}
                className="w-full h-60 object-cover"
              />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <h3 className="text-lg font-semibold text-[#a00a11] mb-4">
                  {item.title || "No Title"}
                </h3>
                <div className="flex gap-2">
                  <button className="bg-[#a00a11] text-amber-50 py-1 px-3 rounded text-sm hover:bg-[#80080e] transition-colors"
                    onClick={() => fetchImage(item.image_file)}>
                    Vton
                  </button>
                  <button
                    className="bg-amber-50 text-[#a00a11] py-1 px-3 rounded text-sm hover:bg-amber-100 transition-colors"
                    onClick={() => handleSimilarSearch(item.image_file)}


                  >

                    Similar Search
                  </button>
                </div>
                {/* Show loading/error/image after clicking Vton */}
                {loading && <p>Loading image...</p>}
                {error && <p className="text-red-500">Error: {error}</p>}
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt="Fetched from API"
                    style={{ maxWidth: '100%', height: 'auto', marginTop: '1rem' }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
