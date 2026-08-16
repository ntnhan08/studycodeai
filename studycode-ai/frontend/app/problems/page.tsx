'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ProblemsPage() {
  const [difficulty, setDifficulty] = useState<string>('')
  const [topic, setTopic] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState('')

  const problems = [
    { id: '1', title: 'Two Sum', difficulty: 'easy', topic: 'Arrays', mastery: 85 },
    { id: '2', title: 'Binary Search', difficulty: 'medium', topic: 'Algorithms', mastery: 72 },
    { id: '3', title: 'Valid Parentheses', difficulty: 'easy', topic: 'Stack', mastery: 90 },
    { id: '4', title: 'Merge Two Sorted Lists', difficulty: 'easy', topic: 'Linked List', mastery: 78 },
    { id: '5', title: 'Maximum Subarray', difficulty: 'medium', topic: 'Dynamic Programming', mastery: 45 },
    { id: '6', title: 'Climbing Stairs', difficulty: 'easy', topic: 'Dynamic Programming', mastery: 88 },
    { id: '7', title: 'Best Time to Buy and Sell Stock', difficulty: 'easy', topic: 'Arrays', mastery: 92 },
    { id: '8', title: '3Sum', difficulty: 'medium', topic: 'Arrays', mastery: 34 },
    { id: '9', title: 'Container With Most Water', difficulty: 'medium', topic: 'Two Pointers', mastery: 56 },
    { id: '10', title: 'Longest Substring Without Repeating Characters', difficulty: 'medium', topic: 'Strings', mastery: 67 },
  ]

  const filteredProblems = problems.filter(problem => {
    if (difficulty && problem.difficulty !== difficulty) return false
    if (topic && problem.topic !== topic) return false
    if (searchQuery && !problem.title.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const topics = Array.from(new Set(problems.map(p => p.topic)))

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">SC</span>
            </div>
            <span className="font-semibold text-lg">StudyCode AI</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
              Dashboard
            </Link>
            <Link href="/progress" className="text-sm text-muted-foreground hover:text-foreground">
              Progress
            </Link>
            <Link href="/mistakes" className="text-sm text-muted-foreground hover:text-foreground">
              Mistakes
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Problem Library</h1>
          <p className="text-muted-foreground">Practice coding problems to improve your skills</p>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-lg p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search problems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-4 py-2 bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="px-4 py-2 bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">All Difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="px-4 py-2 bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">All Topics</option>
              {topics.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <button
              onClick={() => {
                setDifficulty('')
                setTopic('')
                setSearchQuery('')
              }}
              className="px-4 py-2 border border-border rounded-md hover:bg-secondary transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Problems Table */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-secondary">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium">Title</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Difficulty</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Topic</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Your Mastery</th>
                <th className="px-4 py-3 text-right text-sm font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredProblems.map((problem, index) => (
                <tr
                  key={problem.id}
                  className={`border-t border-border ${index % 2 === 0 ? '' : 'bg-secondary/30'}`}
                >
                  <td className="px-4 py-3">
                    <Link
                      href={`/problems/${problem.title.toLowerCase().replace(/\s+/g, '-')}`}
                      className="font-medium hover:text-primary transition-colors"
                    >
                      {problem.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs ${
                      problem.difficulty === 'easy' ? 'bg-green-500/10 text-green-500' :
                      problem.difficulty === 'medium' ? 'bg-yellow-500/10 text-yellow-500' :
                      'bg-red-500/10 text-red-500'
                    }`}>
                      {problem.difficulty.charAt(0).toUpperCase() + problem.difficulty.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{problem.topic}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-secondary rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${problem.mastery}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-muted-foreground">{problem.mastery}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/problems/${problem.title.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-primary hover:underline text-sm font-medium"
                    >
                      Start →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProblems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No problems found matching your filters.</p>
          </div>
        )}
      </main>
    </div>
  )
}
