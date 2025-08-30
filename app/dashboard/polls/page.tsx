"use client";

import Link from "next/link";
import { useState } from "react";

// Mock data for polls
const MOCK_POLLS = [
  {
    id: "1",
    title: "Preferred Database",
    description: "What database do you prefer to use for your projects?",
    options: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Redis"],
    votes: [85, 72, 68, 45, 50],
    createdAt: "2023-08-05",
    createdBy: "Alex Johnson",
  },
  {
    id: "2",
    title: "Favorite Programming Language",
    description: "Which programming language do you enjoy working with the most?",
    options: ["JavaScript", "Python", "Java", "C#"],
    votes: [120, 150, 100, 80],
    createdAt: "2023-08-10",
    createdBy: "Jane Smith",
  },
  {
    id: "3",
    title: "Best Frontend Framework",
    description: "Which frontend framework do you think is the best?",
    options: ["React", "Vue", "Angular", "Svelte", "Solid"],
    votes: [150, 70, 50, 30, 20],
    createdAt: "2023-08-15",
    createdBy: "John Doe",
  },
];

export default function PollsPage() {
  const [polls, setPolls] = useState(MOCK_POLLS);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPolls = polls.filter((poll) =>
    poll.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Polls</h1>
        <Link
          href="/dashboard/polls/create"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
        >
          Create New Poll
        </Link>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search polls..."
          className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPolls.map((poll) => (
          <div
            key={poll.id}
            className="bg-white shadow overflow-hidden rounded-lg hover:shadow-md transition-shadow"
          >
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg font-medium text-gray-900 truncate">{poll.title}</h3>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">{poll.description}</p>
              <div className="mt-4">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{poll.options.length} options</span>
                  <span>{poll.votes.reduce((a, b) => a + b, 0)} votes</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-4 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  Created on {poll.createdAt}
                </div>
                <Link
                  href={`/dashboard/polls/${poll.id}`}
                  className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                >
                  View Poll
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPolls.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No polls found. Create a new poll to get started!</p>
        </div>
      )}
    </div>
  );
}