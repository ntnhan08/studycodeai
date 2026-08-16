'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function DashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState({
    problems_solved: 0,
    accuracy: 0,
    streak: 0,
  })

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    // Fetch user data
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'}/auth/me`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          localStorage.removeItem('token')
          router.push('/login')
          return null
        }
        return res.json()
      })
      .then((data) => {
        if (data) {
          setUser(data)
          // TODO: Fetch actual stats from API
          setStats({
            problems_solved: 42,
            accuracy: 81,
            streak: 12,
          })
        }
      })
      .catch(() => {
        localStorage.removeItem('token')
        router.push('/login')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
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
            <Link href="/problems" className="text-sm text-muted-foreground hover:text-foreground">
              Problems
            </Link>
            <Link href="/progress" className="text-sm text-muted-foreground hover:text-foreground">
              Progress
            </Link>
            <Link href="/mistakes" className="text-sm text-muted-foreground hover:text-foreground">
              Mistakes
            </Link>
            {user && (
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-sm font-medium">
                {user.full_name?.charAt(0) || user.email.charAt(0)}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Good evening, {user?.full_name || 'Student'} 👋
          </h1>
          <p className="text-muted-foreground">Continue your learning journey</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-3xl font-bold mb-2">{stats.problems_solved}</div>
            <div className="text-muted-foreground">Problems Solved</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-3xl font-bold mb-2">{stats.accuracy}%</div>
            <div className="text-muted-foreground">Average Score</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-3xl font-bold mb-2">{stats.streak}</div>
            <div className="text-muted-foreground">Day Streak</div>
          </div>
        </div>

        {/* Continue Learning */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Continue Learning</h2>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold mb-1">Binary Search</h3>
                <p className="text-sm text-muted-foreground">Medium • Algorithms</p>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium mb-1">78%</div>
                <div className="text-xs text-muted-foreground">Progress</div>
              </div>
            </div>
            <div className="w-full bg-secondary rounded-full h-2 mb-4">
              <div className="bg-primary h-2 rounded-full" style={{ width: '78%' }}></div>
            </div>
            <Link
              href="/problems/binary-search"
              className="inline-block bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Continue →
            </Link>
          </div>
        </div>

        {/* Weak Topics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Weak Topics</h2>
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Recursion</span>
                <span className="text-sm text-muted-foreground">62%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-primary/60 h-2 rounded-full" style={{ width: '62%' }}></div>
              </div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Algorithms</span>
                <span className="text-sm text-muted-foreground">54%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-primary/60 h-2 rounded-full" style={{ width: '54%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Problems */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Recommended for You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'Two Sum', difficulty: 'Easy', topic: 'Arrays' },
              { title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack' },
              { title: 'Merge Two Sorted Lists', difficulty: 'Easy', topic: 'Linked List' },
            ].map((problem) => (
              <Link
                key={problem.title}
                href={`/problems/${problem.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors"
              >
                <h3 className="font-semibold mb-2">{problem.title}</h3>
                <div className="flex items-center gap-2 text-sm">
                  <span className={`px-2 py-1 rounded text-xs ${
                    problem.difficulty === 'Easy' ? 'bg-green-500/10 text-green-500' :
                    problem.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-500' :
                    'bg-red-500/10 text-red-500'
                  }`}>
                    {problem.difficulty}
                  </span>
                  <span className="text-muted-foreground">{problem.topic}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
