"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Filter } from "lucide-react"
import { cn } from "@/lib/utils"

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All")

  const projects = [
    { id: 1, title: "Charcoal Architectural Roof", location: "Macomb, MI", category: "Roofing", image: "/images/project-roof-1.jpg" },
    { id: 2, title: "Navy Blue Vinyl Siding", location: "Shelby Twp, MI", category: "Siding", image: "/images/project-siding-1.jpg" },
    { id: 3, title: "Storm Damage Restoration", location: "Sterling Heights, MI", category: "Repair", image: "/images/project-repair.jpg" },
    { id: 4, title: "New Construction Install", location: "Rochester Hills, MI", category: "Roofing", image: "/images/project-new-build.jpg" },
    { id: 5, title: "Trim & Soffit Upgrade", location: "Troy, MI", category: "Siding", image: "/images/project-trim.jpg" },
    { id: 6, title: "Cedar Shake Restoration", location: "Birmingham, MI", category: "Specialty", image: "/images/project-cedar.jpg" },
  ]

  const categories = ["All", "Roofing", "Siding", "Repair", "Specialty"]

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(p => p.category === filter)

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-neutral-950 text-white py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 carbon-fiber-pattern-dark" />
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Our Work Speaks<br /><span className="text-orange-500">For Itself.</span>
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto font-light">
            See why hundreds of homeowners in Metro Detroit trust Kelray.
          </p>
        </div>
      </section>

      <section className="py-16 border-b border-neutral-200">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-6 py-2 text-sm font-bold uppercase tracking-widest transition-all border-2",
                filter === cat
                  ? "border-orange-600 bg-orange-600 text-white"
                  : "border-neutral-200 text-neutral-600 hover:border-neutral-900 hover:text-neutral-900"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group cursor-pointer">
                <div className="aspect-[4/3] bg-neutral-900 relative overflow-hidden mb-4">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500" />
                  <div className="absolute top-4 right-4 bg-black text-white text-xs font-bold uppercase px-3 py-1 tracking-widest">
                    {project.category}
                  </div>
                </div>
                <div className="border-l-4 border-transparent group-hover:border-orange-500 pl-0 group-hover:pl-4 transition-all duration-300">
                  <h3 className="text-2xl font-black uppercase text-neutral-900 mb-1 group-hover:text-orange-600 transition-colors">{project.title}</h3>
                  <p className="text-neutral-500 font-medium flex items-center text-sm uppercase tracking-wide">
                    <MapPinIcon className="h-3 w-3 mr-1 text-neutral-400" />
                    {project.location}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 text-center bg-neutral-950 py-16 px-4 relative overflow-hidden">
            <div className="absolute inset-0 carbon-fiber-pattern-dark opacity-20" />
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-black uppercase text-white mb-6">Ready to start your project?</h3>
              <Button size="lg" className="bg-primary hover:bg-white hover:text-black text-black rounded-none h-16 px-10 text-lg uppercase font-black tracking-widest transition-all" asChild>
                <Link href="/contact">Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}
