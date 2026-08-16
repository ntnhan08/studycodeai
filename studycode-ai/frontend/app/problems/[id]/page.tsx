'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Editor from '@monaco-editor/react'
import Link from 'next/link'

export default function ProblemWorkspace({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [problem, setProblem] = useState<any>(null)
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('python')
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [hints, setHints] = useState<any[]>([])
  const [currentHintLevel, setCurrentHintLevel] = useState(0)
  const [aiMessage, setAiMessage] = useState('Hello! I\'m your AI tutor. Start by reading the problem carefully. What do you think the input and output should be?')

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    // Fetch problem data (mock for now)
    fetchProblemData(params.id)
  }, [params.id, router])

  const fetchProblemData = async (problemId: string) => {
    // Mock problem data - in production, fetch from API
    const mockProblem = {
      id: problemId,
      title: 'Binary Search',
      difficulty: 'medium',
      topic: 'Algorithms',
      description: `Given a sorted array of n integers and a target value, find the index of the target value using binary search.

If the target exists in the array, return its index. Otherwise, return -1.

The algorithm should have O(log n) time complexity.`,
      input_format: 'First line contains n (array size) and target.\nSecond line contains n sorted integers.',
      output_format: 'Return the index of target, or -1 if not found.',
      constraints: '1 ≤ n ≤ 10^5\n-10^9 ≤ target ≤ 10^9\nArray elements are sorted in ascending order.',
      examples: [
        { input: '5, 3\n1 2 3 4 5', output: '2', explanation: 'Target 3 is at index 2' },
        { input: '5, 6\n1 2 3 4 5', output: '-1', explanation: 'Target 6 is not in the array' },
      ],
      starter_code: {
        python: `def binary_search(arr, target):
    # Write your code here
    pass

`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(vector<int>& arr, int target) {
    // Write your code here
    
}

`,
        java: `public class Solution {
    public static int binarySearch(int[] arr, int target) {
        // Write your code here
        
    }
}

`,
      },
    }

    setProblem(mockProblem)
    setCode(mockProblem.starter_code[language as keyof typeof mockProblem.starter_code] || '')
    setLoading(false)
  }

  const handleRunCode = async () => {
    setRunning(true)
    setResult(null)

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'}/problems/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          problem_id: problem.id,
          code: code,
          language: language,
        }),
      })

      // Mock response for now
      setTimeout(() => {
        setResult({
          status: 'wrong_answer',
          tests_passed: 7,
          tests_total: 10,
          runtime: 42,
          memory: 18,
          failed_tests: [
            { input: '[1,3,5]', target: 5, expected: 2, actual: -1 },
          ],
        })
        setAiMessage('Your main approach looks correct, but I noticed an issue with the search boundaries. When the target is larger than mid, what should happen to the left pointer?')
        setRunning(false)
      }, 2000)
    } catch (error) {
      setResult({
        status: 'error',
        message: 'Failed to run code',
      })
      setRunning(false)
    }
  }

  const handleGetHint = () => {
    const hintLevels = [
      'Think about what happens when you compare the target with the middle element.',
      'If target > arr[mid], which half of the array can you eliminate?',
      'You need to update either left or right pointer based on the comparison.',
      'When target > arr[mid], set left = mid + 1. When target < arr[mid], set right = mid - 1.',
      'Pseudocode:\nwhile left <= right:\n  mid = (left + right) // 2\n  if arr[mid] == target: return mid\n  elif target > arr[mid]: left = mid + 1\n  else: right = mid - 1',
    ]

    if (currentHintLevel < hintLevels.length) {
      setAiMessage(`💡 Hint ${currentHintLevel + 1}: ${hintLevels[currentHintLevel]}`)
      setCurrentHintLevel(currentHintLevel + 1)
    }
  }

  const handleLanguageChange = (newLang: string) => {
    setLanguage(newLang)
    if (problem) {
      setCode(problem.starter_code[newLang as keyof typeof problem.starter_code] || '')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">SC</span>
            </div>
          </Link>
          <div>
            <h1 className="font-semibold">{problem?.title}</h1>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className={`px-2 py-0.5 rounded text-xs ${
                problem?.difficulty === 'easy' ? 'bg-green-500/10 text-green-500' :
                problem?.difficulty === 'medium' ? 'bg-yellow-500/10 text-yellow-500' :
                'bg-red-500/10 text-red-500'
              }`}>
                {problem?.difficulty}
              </span>
              <span>{problem?.topic}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-input border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="python">Python</option>
            <option value="cpp">C++</option>
            <option value="java">Java</option>
          </select>
          <button
            onClick={handleRunCode}
            disabled={running}
            className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {running ? 'Running...' : 'Run'}
          </button>
          <button className="border border-border px-6 py-2 rounded-md font-medium hover:bg-secondary transition-colors">
            Submit
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Problem Panel */}
        <div className="w-1/3 border-r border-border overflow-y-auto p-4">
          <h2 className="font-semibold mb-4">Description</h2>
          <div className="prose prose-invert prose-sm max-w-none mb-6">
            <p className="whitespace-pre-line text-muted-foreground">{problem?.description}</p>
          </div>

          <h3 className="font-semibold mb-2">Input Format</h3>
          <p className="text-sm text-muted-foreground mb-4">{problem?.input_format}</p>

          <h3 className="font-semibold mb-2">Output Format</h3>
          <p className="text-sm text-muted-foreground mb-4">{problem?.output_format}</p>

          <h3 className="font-semibold mb-2">Constraints</h3>
          <p className="text-sm text-muted-foreground mb-4 whitespace-pre-line">{problem?.constraints}</p>

          <h3 className="font-semibold mb-2">Examples</h3>
          <div className="space-y-4">
            {problem?.examples.map((example: any, index: number) => (
              <div key={index} className="bg-secondary rounded-lg p-3">
                <div className="text-xs text-muted-foreground mb-2">Example {index + 1}</div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground mb-1">Input:</div>
                    <code className="block bg-background rounded px-2 py-1">{example.input}</code>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Output:</div>
                    <code className="block bg-background rounded px-2 py-1">{example.output}</code>
                  </div>
                </div>
                {example.explanation && (
                  <div className="mt-2 text-xs text-muted-foreground">
                    <strong>Explanation:</strong> {example.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Code Editor */}
        <div className="w-1/3 flex flex-col">
          <Editor
            height="100%"
            language={language === 'python' ? 'python' : language === 'cpp' ? 'cpp' : 'java'}
            value={code}
            onChange={(value) => setCode(value || '')}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              automaticLayout: true,
              scrollBeyondLastLine: false,
            }}
          />
        </div>

        {/* AI Tutor Panel */}
        <div className="w-1/3 border-l border-border flex flex-col">
          <div className="p-4 border-b border-border">
            <h2 className="font-semibold flex items-center gap-2">
              <span>🤖</span> AI Tutor
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="bg-secondary rounded-lg p-4">
              <p className="text-sm">{aiMessage}</p>
            </div>

            {result && (
              <div className={`rounded-lg p-4 ${
                result.status === 'accepted' ? 'bg-green-500/10 border border-green-500' :
                result.status === 'wrong_answer' ? 'bg-yellow-500/10 border border-yellow-500' :
                'bg-destructive/10 border border-destructive'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">
                    {result.status === 'accepted' ? '✓' : result.status === 'wrong_answer' ? '⚠' : '✕'}
                  </span>
                  <span className="font-semibold capitalize">
                    {result.status.replace('_', ' ')}
                  </span>
                </div>
                {result.tests_passed !== undefined && (
                  <div className="text-sm mb-2">
                    Tests: {result.tests_passed} / {result.tests_total} passed
                  </div>
                )}
                {result.runtime && (
                  <div className="text-xs text-muted-foreground">
                    Runtime: {result.runtime} ms | Memory: {result.memory} MB
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="p-4 border-t border-border space-y-2">
            <button
              onClick={handleGetHint}
              className="w-full bg-secondary text-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-secondary/80 transition-colors"
            >
              💡 Get Hint
            </button>
            <button className="w-full border border-border px-4 py-2 rounded-md text-sm font-medium hover:bg-secondary transition-colors">
              🔍 Debug My Code
            </button>
            <button className="w-full border border-border px-4 py-2 rounded-md text-sm font-medium hover:bg-secondary transition-colors">
              ❓ Ask a Question
            </button>
          </div>
        </div>
      </div>

      {/* Result Panel */}
      {result && (
        <div className="border-t border-border bg-card p-4 max-h-48 overflow-y-auto">
          <h3 className="font-semibold mb-2">Test Results</h3>
          {result.failed_tests && result.failed_tests.length > 0 && (
            <div className="space-y-2">
              {result.failed_tests.map((test: any, index: number) => (
                <div key={index} className="bg-destructive/10 border border-destructive rounded-lg p-3 text-sm">
                  <div className="font-medium text-destructive mb-2">Test Case Failed</div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-muted-foreground text-xs">Input</div>
                      <code className="text-xs">{JSON.stringify(test.input)}</code>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs">Expected</div>
                      <code className="text-xs text-green-500">{test.expected}</code>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs">Your Output</div>
                      <code className="text-xs text-red-500">{test.actual}</code>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
