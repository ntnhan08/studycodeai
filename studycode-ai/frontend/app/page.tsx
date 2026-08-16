import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">SC</span>
            </div>
            <span className="font-semibold text-lg">StudyCode AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Login
            </Link>
            <Link 
              href="/register" 
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Learn to Code.{' '}
          <span className="text-primary">Don't Learn to Copy.</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          AI tutor that teaches you how to think, debug and understand code.
          Stop copying solutions. Start understanding them.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link 
            href="/register" 
            className="bg-primary text-primary-foreground px-8 py-3 rounded-md font-medium hover:opacity-90 transition-opacity"
          >
            Start Learning
          </Link>
          <Link 
            href="/problems" 
            className="border border-border px-8 py-3 rounded-md font-medium hover:bg-secondary transition-colors"
          >
            Explore Problems
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { step: 1, title: 'Think', desc: 'Read the problem and plan your approach' },
            { step: 2, title: 'Code', desc: 'Write your solution in the interactive editor' },
            { step: 3, title: 'Get Hints', desc: 'Receive progressive hints when stuck' },
            { step: 4, title: 'Debug', desc: 'AI helps you find and fix errors' },
            { step: 5, title: 'Explain', desc: 'Understand why your code works' },
            { step: 6, title: 'Improve', desc: 'Learn from mistakes and optimize' },
          ].map((item) => (
            <div key={item.step} className="bg-card border border-border rounded-lg p-6">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-primary font-bold">{item.step}</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'AI Socratic Tutor', desc: 'Guides you with questions, not answers' },
            { title: 'Hint Ladder', desc: 'Progressive hints from conceptual to code' },
            { title: 'Interactive Code Editor', desc: 'Monaco editor with syntax highlighting' },
            { title: 'AI Debugger', desc: 'Intelligent error analysis and guidance' },
            { title: 'Understanding Check', desc: 'Verify your comprehension after solving' },
            { title: 'Learning Analytics', desc: 'Track progress and identify weak areas' },
          ].map((feature) => (
            <div key={feature.title} className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="bg-secondary border border-border rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Stop copying code. Start understanding it.</h2>
          <Link 
            href="/register" 
            className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-md font-medium hover:opacity-90 transition-opacity mt-4"
          >
            Start Your Journey
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground text-sm">
          <p>&copy; 2024 StudyCode AI. Built for students who want to truly learn.</p>
        </div>
      </footer>
    </div>
  )
}
