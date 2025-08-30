"use client";

import { useState } from "react";
import Link from "next/link";

// Sample programming languages data
const programmingLanguages = [
  { id: 1, name: "JavaScript", description: "A versatile language for web development", votes: 120 },
  { id: 2, name: "Python", description: "Known for readability and versatility in various domains", votes: 150 },
  { id: 3, name: "Java", description: "Popular for enterprise applications and Android development", votes: 100 },
  { id: 4, name: "C#", description: "Microsoft's language for .NET development", votes: 80 },
  { id: 5, name: "Go", description: "Designed for simplicity and efficiency", votes: 70 },
  { id: 6, name: "Rust", description: "Focused on safety and performance", votes: 60 },
  { id: 7, name: "TypeScript", description: "JavaScript with static typing", votes: 110 },
  { id: 8, name: "PHP", description: "Server-side scripting language for web development", votes: 50 },
];

export default function ProgrammingLanguagesPage() {
  const [languages, setLanguages] = useState(programmingLanguages);
  const [searchTerm, setSearchTerm] = useState("");
  const [userVote, setUserVote] = useState<number | null>(null);

  // Filter languages based on search term
  const filteredLanguages = languages.filter((language) =>
    language.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle voting for a language
  const handleVote = (id: number) => {
    setLanguages(
      languages.map((lang) =>
        lang.id === id ? { ...lang, votes: lang.votes + 1 } : lang
      )
    );
    setUserVote(id);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Programming Languages</h1>
        <p className="text-gray-600 mb-6">
          Browse popular programming languages and vote for your favorite!
        </p>
        
        <div className="mb-6">
          <label htmlFor="search" className="sr-only">
            Search languages
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              id="search"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Search languages"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLanguages.map((language) => (
          <div key={language.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2">{language.name}</h2>
              <p className="text-gray-600 mb-4">{language.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {language.votes} votes
                </span>
                <button
                  onClick={() => handleVote(language.id)}
                  disabled={userVote === language.id}
                  className={`px-4 py-2 rounded-md text-sm font-medium ${
                    userVote === language.id
                      ? "bg-green-100 text-green-800 cursor-not-allowed"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {userVote === language.id ? "Voted" : "Vote"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredLanguages.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No programming languages found matching your search.</p>
        </div>
      )}
    </div>
  );
}