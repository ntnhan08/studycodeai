'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ProgressPage() {
  const knowledgeData = {
    overall: 82,
    byCategory: {
      algorithms: 71,
      dataStructures: 72,
      python: 91,
      cpp: 84,
      sql: 63,
    },
    byTopic: [
      { name: 'Arrays', mastery: 85 },
      { name: 'Strings', mastery: 78 },
      { name: 'Recursion', mastery: 62 },
      { name: 'Dynamic Programming', mastery: 45 },
      { name: 'Trees', mastery: 58 },
      { name: 'Graphs', mastery: 34 },
      { name: 'Sorting', mastery: 84 },
      { name: 'Searching', mastery: 71 },
    ],
  }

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
            <Link href="/problems" className="text-sm text-muted-foreground hover:text-foreground">
              Problems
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
          <h1 className="text-3xl font-bold mb-2">Learning Progress</h1>
          <p className="text-muted-foreground">Track your knowledge growth and identify areas to improve</p>
        </div>

        {/* Overall Knowledge */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Overall Knowledge</h2>
          <div className="flex items-center gap-6">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="16"
                  fill="none"
                  className="text-secondary"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="16"
                  fill="none"
                  strokeDasharray={`${(knowledgeData.overall / 100) * 352} 352`}
                  className="text-primary"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold">{knowledgeData.overall}%</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {Object.entries(knowledgeData.byCategory).map(([category, score]) => (
                  <div key={category}>
                    <div className="text-sm text-muted-foreground capitalize mb-1">{category}</div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${score}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-right mt-1">{score}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Topic Mastery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Topic Mastery</h2>
            <div className="space-y-4">
              {knowledgeData.byTopic.map((topic) => (
                <div key={topic.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{topic.name}</span>
                    <span className="text-sm text-muted-foreground">{topic.mastery}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        topic.mastery >= 80 ? 'bg-green-500' :
                        topic.mastery >= 60 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${topic.mastery}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Knowledge Map Preview */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Knowledge Map</h2>
            <div className="space-y-4">
              <div className="pl-4 border-l-2 border-green-500">
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-sm">Programming Basics</span>
                </div>
              </div>
              <div className="pl-4 border-l-2 border-green-500">
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-sm">Arrays & Strings</span>
                </div>
              </div>
              <div className="pl-4 border-l-2 border-yellow-500">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500">⚠</span>
                  <span className="text-sm">Recursion (62%)</span>
                </div>
                <div className="ml-6 mt-2 space-y-2 pl-4 border-l-2 border-yellow-500">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Tree Traversal</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Backtracking</span>
                  </div>
                </div>
              </div>
              <div className="pl-4 border-l-2 border-red-500">
                <div className="flex items-center gap-2">
                  <span className="text-red-500">●</span>
                  <span className="text-sm">Dynamic Programming (45%)</span>
                </div>
              </div>
              <div className="pl-4 border-l-2 border-red-500">
                <div className="flex items-center gap-2">
                  <span className="text-red-500">●</span>
                  <span className="text-sm">Graphs (34%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Weak Topics Recommendation */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Focus Areas</h2>
          <p className="text-muted-foreground mb-4">Based on your performance, focus on these topics:</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { topic: 'Dynamic Programming', problems: ['Climbing Stairs', 'Maximum Subarray', 'Coin Change'] },
              { topic: 'Graphs', problems: ['Number of Islands', 'BFS/DFS', 'Topological Sort'] },
              { topic: 'Recursion', problems: ['Fibonacci', 'Permutations', 'Subsets'] },
            ].map((item) => (
              <div key={item.topic} className="bg-secondary rounded-lg p-4">
                <h3 className="font-semibold mb-2">{item.topic}</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {item.problems.map((problem) => (
                    <li key={problem} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-primary rounded-full"></span>
                      {problem}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
