"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Find Your Perfect Match
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  Connect with amazing people and discover meaningful relationships. Join thousands of happy couples today.
                </p>
              </div>
              <div className="space-x-4">
                <Link href="/signup">
                  <Button size="lg">Get Started</Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" size="lg">Login</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Safe & Secure</h2>
                <p className="text-gray-500 dark:text-gray-400">
                  Your privacy is our priority. We use advanced security measures to protect your data.
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Verified Profiles</h2>
                <p className="text-gray-500 dark:text-gray-400">
                  All profiles are verified to ensure authenticity and genuine connections.
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Smart Matching</h2>
                <p className="text-gray-500 dark:text-gray-400">
                  Our algorithm helps you find compatible partners based on your interests and values.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}