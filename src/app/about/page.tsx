import Image from "next/image"
import { Quote, Calendar, Award, Users } from "lucide-react"

export default function AboutPage() {
   return (
      <div className="bg-white min-h-screen">
         {/* Hero */}
         <section className="relative py-24 bg-neutral-950 text-white overflow-hidden">
            <div className="absolute inset-0 carbon-fiber-pattern-dark" />
            <div className="absolute inset-0 opacity-20 bg-[url('/images/about-hero.jpg')] bg-cover bg-center mix-blend-overlay" />
            <div className="container mx-auto px-4 relative z-10 text-center">
               <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
                  The Kelray Legacy
               </h1>
               <p className="text-xl text-orange-500 font-bold uppercase tracking-widest">
                  Building Trust Since 1992
               </p>
            </div>
         </section>

         {/* The Story */}
         <section className="py-24">
            <div className="container mx-auto px-4 md:px-6">
               <div className="max-w-5xl mx-auto">
                  <div className="flex flex-col md:flex-row gap-16 mb-24 items-center">
                     <div className="w-full md:w-1/2 relative">
                        <div className="aspect-[4/5] bg-neutral-900 relative overflow-hidden shadow-2xl group">
                           <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500" />
                           {/* Placeholder for Dad Photo */}
                           <img
                              src="/images/owner-portrait.jpg"
                              alt="Kelray Founder"
                              className="absolute inset-0 w-full h-full object-cover"
                           />
                        </div>
                        <div className="absolute -bottom-6 -right-6 bg-orange-600 p-6 text-white shadow-xl hidden md:block">
                           <p className="font-black text-3xl">32+</p>
                           <p className="text-xs font-bold uppercase tracking-widest">Years Active</p>
                        </div>
                     </div>
                     <div className="w-full md:w-1/2">
                        <Quote className="h-12 w-12 text-orange-600 mb-6 opacity-50" />
                        <h2 className="text-3xl md:text-4xl font-black uppercase text-neutral-900 mb-8 leading-tight">
                           "We treat every home like our own. That's not a slogan, that's a promise."
                        </h2>
                        <div className="prose prose-lg text-neutral-600 mb-8">
                           <p>
                              Kelray Construction started with a simple mission: provide honest, high-quality workmanship to the families of Metro Detroit.
                              Over 32 years later, we haven't changed. We are still family-owned, still obsessed with details, and still committed to doing the job right the first time.
                           </p>
                           <p>
                              We aren't a sales company that happens to do roofs. We are builders. We understand the structure of your home, from the framing to the final shingle.
                           </p>
                        </div>
                        <div className="flex items-center space-x-4">
                           <div className="h-px flex-1 bg-neutral-200" />
                           <span className="font-bold uppercase text-neutral-400 text-sm tracking-widest">The Founder</span>
                        </div>
                     </div>
                  </div>

                  {/* Timeline / Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                     <div className="bg-neutral-50 p-8 border border-neutral-200 hover:border-orange-500 transition-colors group">
                        <Calendar className="h-10 w-10 text-neutral-400 group-hover:text-orange-600 mb-4 transition-colors" />
                        <h3 className="text-4xl font-black text-neutral-900 mb-2">1992</h3>
                        <p className="text-neutral-600 font-medium uppercase tracking-wide text-sm">Year Established</p>
                        <p className="text-neutral-500 text-sm mt-2">Founded in Macomb, MI with a single truck and a commitment to quality.</p>
                     </div>
                     <div className="bg-neutral-50 p-8 border border-neutral-200 hover:border-orange-500 transition-colors group">
                        <Award className="h-10 w-10 text-neutral-400 group-hover:text-orange-600 mb-4 transition-colors" />
                        <h3 className="text-4xl font-black text-neutral-900 mb-2">5-Star</h3>
                        <p className="text-neutral-600 font-medium uppercase tracking-wide text-sm">CertainTeed Master</p>
                        <p className="text-neutral-500 text-sm mt-2">Achieved the highest level of certification for roofing excellence.</p>
                     </div>
                     <div className="bg-neutral-50 p-8 border border-neutral-200 hover:border-orange-500 transition-colors group">
                        <Users className="h-10 w-10 text-neutral-400 group-hover:text-orange-600 mb-4 transition-colors" />
                        <h3 className="text-4xl font-black text-neutral-900 mb-2">1000+</h3>
                        <p className="text-neutral-600 font-medium uppercase tracking-wide text-sm">Happy Families</p>
                        <p className="text-neutral-500 text-sm mt-2">Serving generations of homeowners across the Metro Detroit area.</p>
                     </div>
                  </div>

                  {/* Values */}
                  <div className="border-t border-neutral-200 pt-16">
                     <h3 className="text-3xl font-black uppercase text-center mb-12">Our Core Values</h3>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="space-y-4 px-4">
                           <h4 className="text-xl font-black uppercase text-orange-600">Integrity</h4>
                           <p className="text-neutral-600">No hidden fees. No high-pressure sales tactics. Just honest assessments and fair pricing.</p>
                        </div>
                        <div className="space-y-4 px-4 border-l-0 md:border-l border-neutral-200">
                           <h4 className="text-xl font-black uppercase text-orange-600">Quality</h4>
                           <p className="text-neutral-600">We use only the best materials from CertainTeed and never skip steps on installation.</p>
                        </div>
                        <div className="space-y-4 px-4 border-l-0 md:border-l border-neutral-200">
                           <h4 className="text-xl font-black uppercase text-orange-600">Family</h4>
                           <p className="text-neutral-600">When you work with Kelray, you're working with a family that lives in your community.</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>
      </div>
   )
}
