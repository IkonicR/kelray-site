import { Star } from "lucide-react"

export function TestimonialsSection() {
  const reviews = [
    {
      name: "Michael T.",
      location: "Macomb, MI",
      text: "Scott and his team were incredible. They didn't try to sell me a whole new roof when I just needed a repair. Honest, old-school work ethic.",
    },
    {
      name: "Sarah Jenkins",
      location: "Rochester Hills, MI",
      text: "The best contractor experience I've ever had. They stripped the old siding, fixed some hidden rot, and the new Hardie Board looks amazing.",
    },
    {
      name: "David Kowalski",
      location: "Shelby Twp, MI",
      text: "50-year warranty is no joke. These guys are CertainTeed pros. Cleaned up every nail in the yard too. Highly recommended.",
    },
  ]

  return (
    <section className="py-24 bg-neutral-950 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* Header */}
          <div className="space-y-6">
            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">Client Feedback</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none">
              Trusted By<br />Your Neighbors.
            </h2>
            <p className="text-neutral-400 text-lg">
              We've built our reputation one roof at a time. No billboards, just hard work and word of mouth.
            </p>
            <div className="flex items-center space-x-2">
              <div className="flex text-orange-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-6 w-6 fill-current" />)}
              </div>
              <span className="font-bold text-white">5.0 Google Rating</span>
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review, index) => (
              <div key={index} className="bg-neutral-900 p-8 border border-neutral-800 hover:border-orange-500/50 transition-colors duration-300">
                <div className="flex text-orange-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-neutral-300 mb-6 italic leading-relaxed">"{review.text}"</p>
                <div className="flex flex-col">
                  <span className="font-bold text-white uppercase tracking-wide">{review.name}</span>
                  <span className="text-sm text-neutral-500 uppercase tracking-wider">{review.location}</span>
                </div>
              </div>
            ))}
            {/* Call to Action Card */}
            <div className="bg-primary p-8 flex flex-col justify-center items-center text-center border border-orange-500 relative overflow-hidden">
              <div className="absolute inset-0 carbon-fiber-pattern" />
              <div className="relative z-10">
                <h3 className="text-2xl font-black uppercase text-black mb-2">Join Them</h3>
                <p className="text-black/80 mb-6 font-medium">Start your project today.</p>
                <a href="/contact" className="bg-black text-white px-8 py-3 font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors w-full">
                  Get Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
