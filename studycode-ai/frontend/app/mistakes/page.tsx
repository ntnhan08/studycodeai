'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function MistakesPage() {
  const mistakes = [
    {
      id: '1',
      type: 'Off-by-one Error',
      description: 'Incorrect loop boundary or array index',
      occurrences: 7,
      lastOccurrence: 'Today',
      isResolved: false,
      recommendedPractice: ['Binary Search', 'Two Pointers', 'Sliding Window'],
    },
    {
      id: '2',
      type: 'Missing Edge Case',
      description: 'Not handling empty input or null values',
      occurrences: 5,
      lastOccurrence: 'Yesterday',
      isResolved: false,
      recommendedPractice: ['Valid Parentheses', 'Merge Two Sorted Lists'],
    },
    {
      id: '3',
      type: 'Infinite Loop',
      description: 'Loop termination condition not met',
      occurrences: 3,
      lastOccurrence: '3 days ago',
      isResolved: true,
      resolvedDate: 'Last week',
      recommendedPractice: [],
    },
    {
      id: '4',
      type: 'Wrong Data Type',
      description: 'Using incorrect data type for operation',
      occurrences: 4,
      lastOccurrence: 'Last week',
      isResolved: false,
      recommendedPractice: ['Two Sum', 'Add Two Numbers'],
    },
    {
      id: '5',
      type: 'Recursion Base Case',
      description: 'Missing or incorrect base case in recursion',
      occurrences: 6,
      lastOccurrence: '2 weeks ago',
      isResolved: false,
      recommendedPractice: ['Fibonacci Number', 'Climbing Stairs', 'Invert Binary Tree'],
    },
  ]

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
            <Link href="/progress" className="text-sm text-muted-foreground hover:text-foreground">
              Progress
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Mistake History</h1>
          <p className="text-muted-foreground">Learn from your recurring errors and track improvement</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-3xl font-bold text-red-500 mb-2">
              {mistakes.filter(m => !m.isResolved).length}
            </div>
            <div className="text-muted-foreground">Active Mistakes</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-3xl font-bold text-green-500 mb-2">
              {mistakes.filter(m => m.isResolved).length}
            </div>
            <div className="text-muted-foreground">Resolved</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-3xl font-bold mb-2">
              {mistakes.reduce((acc, m) => acc + m.occurrences, 0)}
            </div>
            <div className="text-muted-foreground">Total Occurrences</div>
          </div>
        </div>

        {/* Mistakes List */}
        <div className="space-y-4">
          {mistakes.map((mistake) => (
            <div
              key={mistake.id}
              className={`bg-card border rounded-lg p-6 ${
                mistake.isResolved ? 'border-green-500/30' : 'border-border'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold">{mistake.type}</h3>
                    {mistake.isResolved ? (
                      <span className="px-2 py-1 bg-green-500/10 text-green-500 text-xs rounded">
                        Resolved
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm mb-2">{mistake.description}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Occurrences: {mistake.occurrences}</span>
                    <span>Last: {mistake.lastOccurrence}</span>
                    {mistake.isResolved && (
                      <span>Resolved: {mistake.resolvedDate}</span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-muted-foreground">
                    #{mistake.id.padStart(3, '0')}
                  </div>
                </div>
              </div>

              {!mistake.isResolved && mistake.recommendedPractice.length > 0 && (
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="text-sm font-medium mb-2">Recommended Practice:</div>
                  <div className="flex flex-wrap gap-2">
                    {mistake.recommendedPractice.map((problem) => (
                      <Link
                        key={problem}
                        href={`/problems/${problem.toLowerCase().replace(/\s+/g, '-')}`}
                        className="px-3 py-1 bg-secondary rounded-full text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {problem}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Tips to Avoid Common Mistakes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'Read Constraints Carefully',
                desc: 'Always check input size, value ranges, and edge cases before coding.',
              },
              {
                title: 'Test with Edge Cases',
                desc: 'Empty arrays, single elements, maximum values, and negative numbers.',
              },
              {
                title: 'Trace Your Code',
                desc: 'Manually trace through your logic with a simple example before submitting.',
              },
              {
                title: 'Review After Solving',
                desc: 'After getting AC, review your code for potential improvements and edge cases.',
              },
            ].map((tip) => (
              <div key={tip.title} className="bg-secondary rounded-lg p-4">
                <h3 className="font-medium mb-2">{tip.title}</h3>
                <p className="text-sm text-muted-foreground">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
