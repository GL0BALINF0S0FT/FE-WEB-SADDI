"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function HeaderAlt() {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-bold text-2xl">❤️ DatingApp</span>
        </Link>
        <nav className="flex items-center space-x-6">
          <Link href="/" className="text-sm font-medium hover:underline underline-offset-4">
            Home
          </Link>
          <Link href="/landing" className="text-sm font-medium hover:underline underline-offset-4">
            How It Works
          </Link>
          <Link href="/login">
            <Button variant="secondary">Login</Button>
          </Link>
          <Link href="/signup">
            <Button variant="outline" className="bg-background text-foreground hover:bg-muted">
              Sign Up
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}