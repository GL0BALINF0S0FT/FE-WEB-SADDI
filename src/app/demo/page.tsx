"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeaderAlt } from "@/components/header-alt"
import { FooterAlt } from "@/components/footer-alt"

export default function DemoPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* First Header and Footer */}
      <div className="border-b">
        <Header />
      </div>
      <main className="flex-1">
        <section className="w-full py-12">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">Header & Footer Demo</h1>
                <p className="max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  This page demonstrates both header and footer styles.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div className="border-t">
        <Footer />
      </div>

      {/* Second Header and Footer */}
      <div className="border-b mt-12">
        <HeaderAlt />
      </div>
      <main className="flex-1">
        <section className="w-full py-12">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tighter">Alternative Header & Footer</h2>
                <p className="max-w-[700px] text-gray-500 md:text-lg dark:text-gray-400">
                  This is the alternative header and footer style.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div className="border-t">
        <FooterAlt />
      </div>
    </div>
  )
}