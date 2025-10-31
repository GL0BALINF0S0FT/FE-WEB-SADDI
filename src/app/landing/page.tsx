"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { HeaderAlt } from "@/components/header-alt"
import { FooterAlt } from "@/components/footer-alt"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeaderAlt />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Find Love That Lasts
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  Connect with like-minded individuals and build meaningful relationships. Join our community today.
                </p>
              </div>
              <div className="space-x-4">
                <Link href="/signup">
                  <Button size="lg">Get Started</Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" size="lg">Learn More</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-center mb-12">
              How It Works
            </h2>
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="flex flex-col items-center space-y-2 p-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  1
                </div>
                <h3 className="text-xl font-bold">Create Profile</h3>
                <p className="text-gray-500 dark:text-gray-400 text-center">
                  Set up your profile with your interests, hobbies, and what you're looking for.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 p-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  2
                </div>
                <h3 className="text-xl font-bold">Discover Matches</h3>
                <p className="text-gray-500 dark:text-gray-400 text-center">
                  Our algorithm finds compatible matches based on your preferences and personality.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 p-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  3
                </div>
                <h3 className="text-xl font-bold">Connect & Chat</h3>
                <p className="text-gray-500 dark:text-gray-400 text-center">
                  Start conversations with your matches and build meaningful connections.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterAlt />
    </div>
  )
}