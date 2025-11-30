import { Shield, Hammer, Ruler, Check, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ServicesPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-neutral-950 text-white py-24 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute inset-0 carbon-fiber-pattern-dark" />
        <div className="container mx-auto relative z-10">
          <div className="inline-flex items-center space-x-2 border-l-4 border-orange-500 pl-4 mb-6">
            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">What We Do</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6">
            Industrial Grade<br /><span className="text-orange-500">Protection.</span>
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl font-light">
            Comprehensive exterior solutions engineered for Michigan weather. We don't cut corners; we reinforce them.
          </p>
        </div>
      </section>

      {/* Service 1: Roofing */}
      <section className="py-24 border-b border-neutral-100" id="roofing">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-neutral-100 aspect-[4/3] relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 group">
                <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-all" />
                {/* Placeholder Image */}
                <img
                  src="/images/roofing-detail.jpg"
                  alt="Roofing Detail"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <Hammer className="h-12 w-12 text-orange-500" />
              <h2 className="text-4xl md:text-5xl font-black text-neutral-950 uppercase tracking-tighter">
                Roofing Systems
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed">
                Your roof is your home's first line of defense. We install complete roofing systems, not just shingles. As CertainTeed Select Shingle Masters, we follow a rigorous installation process that allows us to back our work with a 50-year warranty.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ServiceFeature text="Tear-off & Disposal" />
                <ServiceFeature text="Ice & Water Shield" />
                <ServiceFeature text="Synthetic Underlayment" />
                <ServiceFeature text="Proper Ventilation" />
                <ServiceFeature text="Flashing Replacement" />
                <ServiceFeature text="50-Year Warranty" />
              </div>
              <Button className="bg-black hover:bg-primary hover:text-black text-white rounded-none h-12 px-8 uppercase font-bold tracking-wider transition-colors" asChild>
                <Link href="/contact">Request Roof Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service 2: Siding */}
      <section className="py-24 bg-neutral-50 border-b border-neutral-200" id="siding">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <Ruler className="h-12 w-12 text-orange-500" />
              <h2 className="text-4xl md:text-5xl font-black text-neutral-950 uppercase tracking-tighter">
                Siding & Trim
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed">
                Transform your home's curb appeal while improving energy efficiency. We specialize in high-performance vinyl and fiber cement siding that resists fading, cracking, and Michigan winters.
              </p>
              <ul className="space-y-4 border-l-2 border-orange-500 pl-6">
                <li className="space-y-1">
                  <h4 className="font-bold uppercase text-neutral-900">Vinyl Siding</h4>
                  <p className="text-sm text-neutral-600">Low maintenance, high durability, available in dozens of colors.</p>
                </li>
                <li className="space-y-1">
                  <h4 className="font-bold uppercase text-neutral-900">Fiber Cement</h4>
                  <p className="text-sm text-neutral-600">The look of wood without the rot. Fire and pest resistant.</p>
                </li>
                <li className="space-y-1">
                  <h4 className="font-bold uppercase text-neutral-900">Aluminum Trim</h4>
                  <p className="text-sm text-neutral-600">Custom-bent trim for a maintenance-free finish.</p>
                </li>
              </ul>
              <Button className="bg-black hover:bg-primary hover:text-black text-white rounded-none h-12 px-8 uppercase font-bold tracking-wider transition-colors" asChild>
                <Link href="/contact">Request Siding Quote</Link>
              </Button>
            </div>
            <div className="bg-white aspect-[4/3] relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 border border-neutral-200">
              {/* Placeholder Image */}
              <img
                src="/images/siding-transform.jpg"
                alt="Siding Transformation"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service 3: Wood Repair */}
      <section className="py-24" id="wood-repair">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-neutral-100 aspect-[4/3] relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 group">
                {/* Placeholder Image */}
                <img
                  src="/images/carpentry-detail.jpg"
                  alt="Carpentry Detail"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <Shield className="h-12 w-12 text-orange-500" />
              <h2 className="text-4xl md:text-5xl font-black text-neutral-950 uppercase tracking-tighter">
                Structural Wood Repair
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed">
                Most contractors cover up the rot. We fix it. Before any new roof or siding goes on, we ensure the bones of your house are solid. We are carpenters first.
              </p>
              <div className="bg-orange-50 p-6 border-l-4 border-orange-500 relative overflow-hidden">
                <div className="absolute inset-0 carbon-fiber-pattern opacity-10" />
                <div className="relative z-10">
                  <h4 className="font-bold uppercase text-neutral-900 mb-2">The Kelray Promise</h4>
                  <p className="text-neutral-700 italic">"We never enclose a problem. If we find rot, we replace it."</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ServiceFeature text="Rotted Decking" />
                <ServiceFeature text="Fascia & Rake Boards" />
                <ServiceFeature text="Soffit Framing" />
                <ServiceFeature text="Window Headers" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-black text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6">
            Stop Worrying About Your Home
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto font-bold">
            Get an honest assessment from a family business that's been doing this for 32 years.
          </p>
          <Button size="lg" className="bg-black text-white hover:bg-white hover:text-black h-16 px-12 text-xl font-black uppercase tracking-widest rounded-none transition-all shadow-xl" asChild>
            <Link href="/contact">Get A Free Inspection</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

function ServiceFeature({ text }: { text: string }) {
  return (
    <div className="flex items-center space-x-3">
      <div className="h-2 w-2 bg-orange-500 rounded-none rotate-45" /> {/* Diamond bullet */}
      <span className="font-bold text-neutral-800 uppercase text-sm tracking-wide">{text}</span>
    </div>
  )
}