"use client"

import { HeaderAlt } from "@/components/header-alt"
import { FooterAlt } from "@/components/footer-alt"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeaderAlt />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">About DatingApp</h1>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  We believe everyone deserves to find love. Our mission is to create meaningful connections in a safe and enjoyable environment.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <h2 className="text-2xl font-bold">Our Story</h2>
                <p className="text-gray-500 dark:text-gray-400">
                  Founded in 2025, DatingApp started with a simple idea: that technology could help people find meaningful relationships. 
                  What began as a small project has grown into a community of millions of people looking for love.
                </p>
                <p className="text-gray-500 dark:text-gray-400">
                  Our team of passionate engineers, designers, and relationship experts work tirelessly to create the best possible experience 
                  for our users. We prioritize safety, authenticity, and genuine connection above all else.
                </p>
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <h2 className="text-2xl font-bold">Our Values</h2>
                <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                  <li>• Safety and security for all users</li>
                  <li>• Authenticity and real connections</li>
                  <li>• Inclusivity and diversity</li>
                  <li>• Transparency and honesty</li>
                  <li>• Continuous improvement</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterAlt />
    </div>
  )
}