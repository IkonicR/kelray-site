import Link from "next/link"
import { Hammer, Ruler, Shield, ArrowRight } from "lucide-react"

export function ServicesGrid() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span className="text-orange-600 font-bold tracking-widest uppercase text-sm">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-black text-neutral-950 uppercase tracking-tight mt-2">
              Master Craftsmanship
            </h2>
          </div>
          <Link href="/services" className="hidden md:flex items-center font-bold text-neutral-900 hover:text-orange-600 transition-colors mt-4 md:mt-0 border-b-2 border-black hover:border-orange-600 pb-1 uppercase tracking-wide">
            View All Services <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 h-auto md:h-[600px]">
          {/* Card 1: Roofing (Large) */}
          <div className="group relative md:col-span-2 md:row-span-2 overflow-hidden bg-neutral-950 border border-neutral-900">
            <div className="absolute inset-0 bg-[url('/images/service-roofing.jpg')] bg-cover bg-center opacity-50 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            <div className="relative h-full flex flex-col justify-end p-8 md:p-12">
              <div className="mb-6 transform translate-y-0 transition-transform duration-500 group-hover:-translate-y-2">
                <div className="h-14 w-14 bg-primary flex items-center justify-center mb-6 relative overflow-hidden">
                  <div className="absolute inset-0 carbon-fiber-pattern" />
                  <Hammer className="h-7 w-7 text-white relative z-10" />
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-white uppercase mb-3 leading-none">Roofing<br />Systems</h3>
                <p className="text-neutral-300 max-w-md mb-6 opacity-90 text-lg leading-relaxed group-hover:text-white transition-colors">
                  Certified CertainTeed installation with industry-leading warranties. We protect what matters most against Michigan weather.
                </p>

                <div className="flex items-center space-x-4 pt-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <Link href="/services#roofing" className="bg-white text-black px-6 py-3 font-bold uppercase tracking-wider hover:bg-primary hover:text-black transition-colors">
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Siding */}
          <div className="group relative overflow-hidden bg-neutral-900 border border-neutral-800">
            <div className="absolute inset-0 bg-[url('/images/service-siding.jpg')] bg-cover bg-center opacity-40 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="relative h-full flex flex-col justify-end p-8">
              <div className="transform translate-y-0 transition-transform duration-500 group-hover:-translate-y-2">
                <Ruler className="h-8 w-8 text-orange-500 mb-4" />
                <h3 className="text-2xl font-black text-white uppercase mb-2">Siding & Trim</h3>
                <div className="h-0.5 w-12 bg-primary mb-4 group-hover:w-full transition-all duration-500" />
                <Link href="/services#siding" className="text-white font-bold uppercase tracking-wider flex items-center hover:text-orange-500 transition-colors text-sm">
                  Explore <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Card 3: Wood Repair */}
          <div className="group relative overflow-hidden bg-neutral-900 border border-neutral-800">
            <div className="absolute inset-0 bg-[url('/images/service-wood.jpg')] bg-cover bg-center opacity-40 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="relative h-full flex flex-col justify-end p-8">
              <div className="transform translate-y-0 transition-transform duration-500 group-hover:-translate-y-2">
                <Shield className="h-8 w-8 text-orange-500 mb-4" />
                <h3 className="text-2xl font-black text-white uppercase mb-2">Wood Restoration</h3>
                <div className="h-0.5 w-12 bg-primary mb-4 group-hover:w-full transition-all duration-500" />
                <Link href="/services#wood-repair" className="text-white font-bold uppercase tracking-wider flex items-center hover:text-orange-500 transition-colors text-sm">
                  Explore <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
