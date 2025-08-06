'use client'

export default function SimpleCenteredWithGradient() {
  return (
    <div className="relative overflow-hidden">
      {/* Soft gradient background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, 
            rgba(99, 102, 241, 0.03) 0%, 
            rgba(99, 102, 241, 0.06) 25%, 
            rgba(99, 102, 241, 0.04) 75%, 
            rgba(99, 102, 241, 0.02) 100%)`
        }}
      />
      
      <div className="relative mx-auto max-w-7xl px-6 py-32 sm:py-48 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-[var(--color-foreground)] md:text-5xl">
            Ready to meet your
            <span className="text-[var(--color-accent)]" > campus community?
            </span>
          </h2>
          
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-foreground-secondary)]">
            Join thousands of students who've already discovered their college connections. Sign up with your university email and start chatting safely today.
          </p>
          
          <div className="mt-12">
            <form className="mx-auto max-w-md">
              <div className="space-y-4">                
                <button
                  type="button"
                  className="w-full rounded-xl bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-dark)] px-6 py-4 text-base font-semibold text-white shadow-lg shadow-[var(--color-accent)]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[var(--color-accent)]/30 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2"
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Sign up with .edu email
                  </span>
                </button>
                
                <p className="text-sm text-center text-[var(--color-foreground-secondary)]">
                  No credit card required • Free for all students
                </p>
              </div>
            </form>
            
            <div className="mt-12">
              <p className="text-sm font-medium text-[var(--color-foreground-secondary)] mb-6">
                Over 50,000 students have already connected
              </p>
              
              <div className="flex items-center justify-center gap-8 text-xs text-[var(--color-foreground-tertiary)]">
                <span className="flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  iOS & Android
                </span>
                <span>•</span>
                <span>24/7 Support</span>
                <span>•</span>
                <span>End-to-end encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Subtle decorative elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20">
        <div className="h-64 w-64 rounded-full bg-gradient-radial from-[var(--color-accent)]/20 to-transparent blur-xl"/>
      </div>
    </div>
  )
}