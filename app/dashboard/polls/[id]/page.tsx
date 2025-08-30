"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

// Mock poll data - in a real app, this would come from an API
const mockPolls = {
  "1": {
    id: "1",
    title: "Preferred Database",
    description: "What database do you prefer to use for your projects?",
    options: [
      { id: 1, text: "PostgreSQL", votes: 85 },
      { id: 2, text: "MySQL", votes: 72 },
      { id: 3, text: "MongoDB", votes: 68 },
      { id: 4, text: "SQLite", votes: 45 },
      { id: 5, text: "Redis", votes: 50 }
    ],
    totalVotes: 320,
    createdAt: "2023-08-05",
    isActive: true
  },
  "2": {
    id: "2",
    title: "Favorite Programming Language",
    description: "Which programming language do you enjoy working with the most?",
    options: [
      { id: 1, text: "JavaScript", votes: 120 },
      { id: 2, text: "Python", votes: 150 },
      { id: 3, text: "Java", votes: 100 },
      { id: 4, text: "C#", votes: 80 }
    ],
    totalVotes: 450,
    createdAt: "2023-08-10",
    isActive: true
  }
};

export default function PollViewPage() {
  const params = useParams();
  const pollId = params.id as string;
  const poll = mockPolls[pollId as keyof typeof mockPolls];
  
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [pollData, setPollData] = useState(poll);

  if (!poll) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Poll Not Found</h1>
          <p className="text-gray-600 mb-6">The poll you're looking for doesn't exist or has been removed.</p>
          <Link
            href="/dashboard/polls"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            Back to Polls
          </Link>
        </div>
      </div>
    );
  }

  const handleVote = () => {
    if (selectedOption === null) return;
    
    const updatedOptions = pollData.options.map(option => 
      option.id === selectedOption 
        ? { ...option, votes: option.votes + 1 }
        : option
    );
    
    setPollData({
      ...pollData,
      options: updatedOptions,
      totalVotes: pollData.totalVotes + 1
    });
    
    setHasVoted(true);
  };

  const getPercentage = (votes: number) => {
    return pollData.totalVotes > 0 ? Math.round((votes / pollData.totalVotes) * 100) : 0;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Link
            href="/dashboard/polls"
            className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-500 mb-4"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Polls
          </Link>
        </div>

        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">{pollData.title}</h1>
            <p className="text-gray-600 mt-2">{pollData.description}</p>
            <div className="flex items-center mt-4 text-sm text-gray-500">
              <span>{pollData.options.length} options</span>
              <span className="mx-2">•</span>
              <span>{pollData.totalVotes} votes</span>
              <span className="mx-2">•</span>
              <span>Created on {pollData.createdAt}</span>
            </div>
          </div>

          <div className="p-6">
            {!hasVoted ? (
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Cast your vote:</h3>
                {pollData.options.map((option) => (
                  <label key={option.id} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="poll-option"
                      value={option.id}
                      checked={selectedOption === option.id}
                      onChange={() => setSelectedOption(option.id)}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                    />
                    <span className="text-gray-900">{option.text}</span>
                  </label>
                ))}
                <button
                  onClick={handleVote}
                  disabled={selectedOption === null}
                  className={`w-full mt-6 px-4 py-2 rounded-md text-sm font-medium ${
                    selectedOption === null
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  Submit Vote
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Results:</h3>
                {pollData.options.map((option) => (
                  <div key={option.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-900">{option.text}</span>
                      <span className="text-sm text-gray-500">
                        {option.votes} votes ({getPercentage(option.votes)}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${getPercentage(option.votes)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
                <div className="mt-6 p-4 bg-green-50 rounded-md">
                  <p className="text-green-800 text-sm">Thank you for voting! Your vote has been recorded.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}