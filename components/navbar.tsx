"use client"

import Link from "next/link"
import { Search, ChevronDown, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-lg font-bold text-primary-foreground">E</span>
          </div>
          <span className="text-xl font-bold">EduSnap</span>
        </Link>

        {/* Desktop Search Bar */}
        <div className="hidden flex-1 max-w-xl mx-8 md:flex">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" placeholder="Search for courses..." className="w-full pl-10" />
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-primary">
              Courses <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/courses">All Courses</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/courses?category=design">Design</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/courses?category=development">Development</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/courses?category=business">Business</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/mentors" className="text-sm font-medium hover:text-primary">
            Mentors
          </Link>

          <Link href="/about" className="text-sm font-medium hover:text-primary">
            About
          </Link>

          <Link href="/login">
            <Button variant="ghost">Login</Button>
          </Link>

          <Link href="/signup">
            <Button>Sign Up</Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="flex flex-col gap-6 mt-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input type="search" placeholder="Search for courses..." className="w-full pl-10" />
              </div>

              <Link href="/courses" className="text-sm font-medium hover:text-primary">
                Courses
              </Link>

              <Link href="/mentors" className="text-sm font-medium hover:text-primary">
                Mentors
              </Link>

              <Link href="/about" className="text-sm font-medium hover:text-primary">
                About
              </Link>

              <div className="flex flex-col gap-3 pt-4 border-t">
                <Link href="/login">
                  <Button variant="outline" className="w-full bg-transparent">
                    Login
                  </Button>
                </Link>

                <Link href="/signup">
                  <Button className="w-full">Sign Up</Button>
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}
