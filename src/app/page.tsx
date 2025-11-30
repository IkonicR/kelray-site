import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Shield, ArrowRight, Star, Check } from "lucide-react"
import { ProcessSection } from "@/components/home/ProcessSection"
import { TestimonialsSection } from "@/components/home/TestimonialsSection"
import { ServicesGrid } from "@/components/home/ServicesGrid"

export default function HomePage() {
   return (
      <div className="flex flex-col min-h-screen">
         {/* Hero Section - High Impact, Dark Mode Override */}
         <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-black">
            {/* Background Image with Dark Overlay */}
            <div className="absolute inset-0 z-0">
               <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent z-10" />
               <div className="absolute inset-0 bg-[url('/images/home-hero.jpg')] bg-cover bg-center opacity-60 grayscale-[30%]" />
            </div>

            <div className="container relative z-20 mx-auto px-4 md:px-6 pt-20">
               <div className="max-w-4xl space-y-8">
                  <div className="inline-flex items-center space-x-2 border-l-4 border-orange-500 pl-4">
                     <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">Est. 1992</span>
                     <span className="text-white/60 text-sm uppercase tracking-widest">Macomb • Detroit • Michigan</span>
                  </div>

                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] uppercase">
                     Built Strong.<br />
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                        Built to Last.
                     </span>
                  </h1>

                  <p className="text-xl md:text-2xl text-gray-300 max-w-2xl font-light leading-relaxed">
                     Metro Detroit's premier roofing and exterior specialists.
                     Family-owned, 5-Star CertainTeed certified, and obsessed with quality.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                     <Button size="lg" className="bg-primary hover:bg-orange-500 text-black h-14 px-8 text-lg font-black uppercase tracking-wider rounded-none border-2 border-primary hover:border-orange-500" asChild>
                        <Link href="/contact">Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" /></Link>
                     </Button>
                     <Button size="lg" className="bg-transparent border border-white/30 text-white hover:bg-white hover:text-black h-14 px-8 text-lg font-bold uppercase tracking-wider rounded-none backdrop-blur-sm transition-colors" asChild>
                        <Link href="/projects">View Our Work</Link>
                     </Button>
                  </div>

                  <div className="pt-12 flex items-center gap-8 text-white/80">
                     <div className="flex items-center gap-2">
                        <Shield className="h-6 w-6 text-orange-500" />
                        <span className="font-bold uppercase text-sm tracking-wide">50-Year Warranty</span>
                     </div>
                     <div className="w-px h-6 bg-white/20" />
                     <div className="flex items-center gap-2">
                        <Star className="h-6 w-6 text-orange-500" />
                        <span className="font-bold uppercase text-sm tracking-wide">5-Star Rated</span>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Process Section */}
         <ProcessSection />

         {/* Services Grid Section */}
         <ServicesGrid />

         {/* Trust / Numbers Section (High Contrast) */}
         <section className="py-20 bg-neutral-950 text-white border-y border-white/10">
            <div className="container mx-auto px-4 md:px-6">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
                  <div className="py-4">
                     <div className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-600">32+</div>
                     <div className="text-orange-500 font-bold uppercase tracking-widest mt-2">Years Experience</div>
                  </div>
                  <div className="py-4">
                     <div className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-600">50</div>
                     <div className="text-orange-500 font-bold uppercase tracking-widest mt-2">Year Warranty</div>
                  </div>
                  <div className="py-4">
                     <div className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-600">100%</div>
                     <div className="text-orange-500 font-bold uppercase tracking-widest mt-2">Satisfaction</div>
                  </div>
               </div>
            </div>
         </section>

         {/* About Preview */}
         <section className="py-24 bg-neutral-50">
            <div className="container mx-auto px-4 md:px-6">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className="space-y-8">
                     <div className="inline-flex items-center space-x-2 border-l-4 border-orange-500 pl-4">
                        <span className="text-neutral-500 font-bold tracking-widest uppercase text-sm">Family Owned Since 1992</span>
                     </div>
                     <h2 className="text-4xl md:text-5xl font-black text-neutral-950 uppercase tracking-tight leading-none">
                        More Than Just<br />Contractors.
                     </h2>
                     <p className="text-lg text-neutral-600 leading-relaxed">
                        We are a family business rooted in Macomb, Michigan. When you hire Kelray, you aren't getting a faceless crew; you're getting neighbors who care about their reputation and your home.
                     </p>
                     <ul className="space-y-4">
                        {['CertainTeed Select Shingle Masters', 'Licensed & Fully Insured', 'Owner-Operated Quality Control'].map((item, i) => (
                           <li key={i} className="flex items-center font-bold text-neutral-800">
                              <div className="h-6 w-6 rounded-full bg-orange-100 flex items-center justify-center mr-4 relative overflow-hidden">
                                 <div className="absolute inset-0 carbon-fiber-pattern opacity-20" />
                                 <Check className="h-4 w-4 text-orange-600 relative z-10" />
                              </div>
                              {item}
                           </li>
                        ))}
                     </ul>
                     <Button size="lg" className="bg-black text-white hover:bg-neutral-800 rounded-none px-8 h-12 uppercase font-bold tracking-wider" asChild>
                        <Link href="/about">Read Our Story</Link>
                     </Button>
                  </div>
                  <div className="relative">
                     <div className="absolute -inset-4 border-2 border-orange-500 z-0 translate-x-4 translate-y-4 hidden md:block" />
                     <div className="relative z-10 aspect-[4/5] bg-neutral-200 grayscale hover:grayscale-0 transition-all duration-500 overflow-hidden">
                        {/* Placeholder for Dad Photo */}
                        <img
                           src="/images/owner-portrait.jpg"
                           alt="Kelray Construction Owner"
                           className="absolute inset-0 w-full h-full object-cover"
                        />
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Testimonials */}
         <TestimonialsSection />

         {/* CTA Section */}
         <section className="py-32 bg-primary relative overflow-hidden">
            <div className="absolute inset-0 carbon-fiber-pattern" />
            <div className="container relative z-10 mx-auto px-4 text-center">
               <h2 className="text-4xl md:text-6xl font-black text-black uppercase tracking-tight mb-8">
                  Ready to Fix It <span className="text-white">For Good?</span>
               </h2>
               <p className="text-xl text-black/80 max-w-2xl mx-auto mb-12 font-bold">
                  Don't settle for temporary patches. Get the 50-year solution from Kelray Construction.
               </p>
               <Button size="lg" className="bg-black text-white hover:!bg-white hover:!text-black h-16 px-12 text-xl font-black uppercase tracking-widest rounded-none transition-colors duration-300 transform hover:-translate-y-1 shadow-xl border-2 border-transparent hover:border-black" asChild>
                  <Link href="/contact">Get Your Free Quote</Link>
               </Button>
            </div>
         </section>
      </div>
   )
}
