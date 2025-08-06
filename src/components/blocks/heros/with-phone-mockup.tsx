'use client'

import { useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { ChevronRightIcon, AcademicCapIcon } from '@heroicons/react/20/solid'

const navigation = [
  { name: 'Features', href: '#features' },
  { name: 'Safety', href: '#safety' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

export default function WithPhoneMockup() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="relative overflow-hidden" style={{background: 'var(--color-background)'}}>
      <header className="absolute inset-x-0 top-0 z-50">
        <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8">
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="sr-only">CampusConnect</span>
              <div className="flex items-center space-x-2">
                <AcademicCapIcon className="h-8 w-8 text-[var(--color-accent)]" style={{filter: 'drop-shadow(0 0 8px rgba(99, 102, 241, 0.3))'}} />
                <span className="text-xl font-bold text-[var(--color-foreground)] tracking-tight">CampusConnect</span>
              </div>
            </a>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            {navigation.map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                className="text-sm font-medium text-[var(--color-foreground-secondary)] hover:text-[var(--color-foreground)] transition-colors duration-300 hover:underline hover:underline-offset-4 decoration-[var(--color-accent)] decoration-2"
              >
                {item.name}
              </a>
            ))}
          </div>
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <a 
              href="#" 
              className="text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-dark)] transition-colors duration-300 bg-[var(--color-accent)]/10 px-4 py-2 rounded-lg"
            >
              Log in →
            </a>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-[var(--color-foreground-secondary)] hover:bg-[var(--color-surface-muted)] transition-colors duration-300"
            >
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>
        </nav>
        <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden" >
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-[var(--color-surface)] p-6 sm:max-w-sm sm:ring-1 sm:ring-[var(--color-border)] shadow-2xl" style={{boxShadow: 'var(--color-shadow-lg)'}}>
            <div className="flex items-center justify-between">
              <a href="#" className="-m-1.5 p-1.5">
                <span className="sr-only">CampusConnect</span>
                <div className="flex items-center space-x-2">
                  <AcademicCapIcon className="h-8 w-8 text-[var(--color-accent)]" />
                  <span className="text-xl font-bold text-[var(--color-foreground)] tracking-tight">CampusConnect</span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-[var(--color-foreground-secondary)] hover:bg-[var(--color-surface-muted)] transition-colors duration-300"
              >
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-[var(--color-border)]">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-medium text-[var(--color-foreground-secondary)] hover:text-[var(--color-foreground)] hover:bg-[var(--color-surface-soft)] transition-all duration-300"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
                <div className="py-6">
                  <a
                    href="#"
                    className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-all duration-300"
                  >
                    Log in
                  </a>
                </div>
              </div>
            </div>
          </DialogPanel>
        </Dialog>
      </header>

      <div className="relative isolate pt-20">
        {/* Soft gradient background */}
        <div className="absolute inset-x-0 -top-20 -z-10 mx-auto h-[1000px] w-full max-w-7xl overflow-hidden" >
          <div className="absolute -top-40 left-1/2 aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-[var(--color-accent)] opacity-5 mask-[linear-gradient(45deg,white_10%,transparent_90%)]">
            </div>
        </div>
        
        <div className="mx-auto max-w-7xl px-6 py-32 sm:py-48 lg:flex lg:items-center lg:gap-x-10 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:flex-auto">
            <div className="inline-flex items-center rounded-full bg-gradient-to-r from-[var(--color-accent)]/10 to-[var(--color-accent)]/20 px-4 py-2 text-sm font-medium text-[var(--color-accent)] ring-1 ring-[var(--color-accent)]/20">
              <AcademicCapIcon className="mr-2 h-4 w-4" />
              Verified college students
            </div>
            <h1 className="mt-8 text-5xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-7xl">
              Connect with students <span className="text-[var(--color-accent)]">
                safely</span>
            </h1>
            <p className="mt-8 text-xl leading-8 text-[var(--color-foreground-secondary)]">
              Video chat with verified university students in a secure, fun environment. Make new friends, find study partners, or just hang out — all with your .edu email verification.
            </p>
            <div className="mt-12 flex items-center gap-x-6">
              <a
                href="#"
                className="rounded-lg bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-dark)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--color-accent)]/20 transition-all duration-300 hover:shadow-xl hover:shadow-[var(--color-accent)]/30 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2"
              >
                Sign Up with University Email
              </a>
              <a
                href="#"
                className="text-sm font-semibold text-[var(--color-foreground-secondary)] hover:text-[var(--color-foreground)] inline-flex items-center group"
              >
                Learn more
                <span className="ml-1 transform transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
          <div className="mt-20 sm:mt-32 lg:mt-0 lg:shrink-0 lg:grow">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-dark)] rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative">
                <svg role="img" viewBox="0 0 366 729" className="mx-auto w-91.5 max-w-full drop-shadow-2xl">
                  <title>CampusConnect app interface preview</title>
                  <defs>
                    <linearGradient id="phone-gradient" x1="0%" y1="0%" x2="100%" y2="100%" >
                      <stop offset="0%" stopColor="#f8fafc" />
                      <stop offset="100%" stopColor="#e2e8f0" />
                    </linearGradient>
                    <clipPath id="2ade4387-9c63-4fc4-b754-10e687a0d332">
                      <rect rx={24} width={300} height={660} />
                    </clipPath>
                  </defs>
                  <path
                    d="M363.315 64.213C363.315 22.99 341.312 1 300.092 1H66.751C25.53 1 3.528 22.99 3.528 64.213v44.68l-.857.143A2 2 0 0 0 1 111.009v24.611a2 2 0 0 0 1.671 1.973l.95.158a2.26 2.26 0 0 1-.093.236v26.173c.212.1.398.296.541.643l-1.398.233A2 2 0 0 0 1 167.009v47.611a2 2 0 0 0 1.671 1.973l1.368.228c-.139.319-.314.533-.511.653v16.637c.221.104.414.313.56.689l-1.417.236A2 2 0 0 O 1 237.009v47.611a2 2 0 0 0 1.671 1.973l1.347.225c-.135.294-.302.493-.49.607v377.681c0 41.213 22 63.208 63.223 63.208h95.074c.947-.504 2.717-.843 4.745-.843l.141.001h.194l.086-.001 33.704.005c1.849.043 3.442.37 4.323.838h95.074c41.222 0 63.223-21.999 63.223-63.212v-394.63c-.259-.275-.48-.796-.63-1.47l-.011-.133 1.655-.276A2 2 0 0 O 366 266.62v-77.611a2 2 0 0 0-1.671-1.973l-1.712-.285c.148-.839.396-1.491.698-1.811V64.213Z"
                    fill="url(#phone-gradient)"
                    stroke="#e2e8f0"
                    strokeWidth="1"
                    className="drop-shadow-sm"
                  />
                  <path
                    d="M16 59c0-23.748 19.252-43 43-43h246c23.748 0 43 19.252 43 43v615c0 23.196-18.804 42-42 42H58c-23.196 0-42-18.804-42-42V59Z"
                    fill="#ffffff"
                    className="drop-shadow-sm"
                  />
                  <foreignObject
                    width={300}
                    height={660}
                    clipPath="url(#2ade4387-9c63-4fc4-b754-10e687a0d332)"
                    transform="translate(33 35)"
                  >
                    <div className="relative w-full h-full bg-gradient-to-br from-white to-[#f8fafc]">
                      <div className="h-[55px] bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-dark)] rounded-t-2xl flex items-center justify-center shadow-sm">
                        <h3 className="text-white font-semibold text-sm">Live Campus Chat</h3>
                      </div>
                      <div className="p-4 space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          {[ 
                            { name: "Emma", school: "Yale", color: "from-purple-100 to-pink-100" },
                            { name: "James", school: "MIT", color: "from-blue-100 to-cyan-100" },
                            { name: "Sarah", school: "Stanford", color: "from-green-100 to-emerald-100" },
                            { name: "Michael", school: "Harvard", color: "from-orange-100 to-red-100" }
                          ].map((student, i) => (
                            <div key={i} className={`aspect-square rounded-lg bg-gradient-to-br ${student.color} flex flex-col items-center justify-center p-3 shadow-sm group hover:shadow-md transition-shadow duration-300`}>
                              <div className="w-12 h-12 rounded-full bg-gray-200 mb-2 animate-pulse" />
                              <span className="text-xs font-medium text-gray-700">{student.name}</span>
                              <span className="text-xs text-gray-500">{student.school}</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 p-3 bg-white rounded-lg shadow-sm border border-gray-100">
                          <p className="text-xs text-gray-600">✓ Verified .edu users only</p>
                          <div className="flex items-center mt-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                            <span className="text-xs text-gray-500">18 students online now</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </foreignObject>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}