"use client"

import Link from "next/link"
import { Menu, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-white/90 backdrop-blur-md border-neutral-200 py-2 shadow-sm" : "bg-transparent py-4 dark:border-white/10"
      )}
    >
      <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-2 group">
          {/* Logo Placeholder - Text for now but styled heavily */}
          <div className="flex flex-col">
            <span className={cn("text-2xl font-black tracking-tighter uppercase leading-none transition-colors", scrolled ? "text-black" : "text-white")}>
              Kelray
            </span>
            <span className={cn("text-xs font-bold tracking-[0.2em] text-orange-500 uppercase leading-none group-hover:text-orange-400 transition-colors")}>
              Construction
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-bold uppercase tracking-wide transition-colors hover:text-orange-500",
                scrolled ? "text-neutral-800" : "text-white/90"
              )}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center space-x-4 ml-4 border-l pl-6 border-white/20">
            <a href="tel:5865664037" className={cn("flex items-center font-bold hover:text-orange-500 transition-colors", scrolled ? "text-neutral-900" : "text-white")}>
              <Phone className="h-4 w-4 mr-2 text-orange-500" />
              (586) 566-4037
            </a>
            <Button asChild className="bg-primary hover:bg-orange-500 text-black rounded-none font-bold uppercase tracking-wider px-6">
              <Link href="/contact">Free Quote</Link>
            </Button>
          </div>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={cn(scrolled ? "text-black" : "text-white")}>
                <Menu className="h-8 w-8" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black border-l-neutral-800 text-white w-full sm:w-[400px] p-6">
              <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              <nav className="flex flex-col space-y-6 mt-12">
                <Link
                  href="/"
                  className="text-3xl font-black uppercase tracking-tight hover:text-orange-500 transition-colors py-2 block"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-3xl font-black uppercase tracking-tight hover:text-orange-500 transition-colors py-2 block"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="h-px bg-white/10 my-4" />
                <a href="tel:5865664037" className="text-xl font-bold flex items-center text-neutral-300 hover:text-white py-2">
                  <Phone className="h-5 w-5 mr-3 text-orange-500" />
                  (586) 566-4037
                </a>
                <Button asChild className="w-full mt-4 bg-primary hover:bg-orange-500 text-black rounded-none h-14 text-lg font-bold uppercase">
                  <Link href="/contact" onClick={() => setIsOpen(false)}>Get a Quote</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}