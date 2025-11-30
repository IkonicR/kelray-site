import { ClipboardList, Calculator, Hammer, ShieldCheck } from "lucide-react"

export function ProcessSection() {
  const steps = [
    {
      icon: <ClipboardList className="h-8 w-8 text-orange-500" />,
      title: "1. Inspection",
      description: "We climb the roof. We check the attic. We find the root cause, not just the symptom.",
    },
    {
      icon: <Calculator className="h-8 w-8 text-orange-500" />,
      title: "2. Honest Quote",
      description: "No hidden fees. You get a detailed, itemized proposal explaining exactly what we'll do.",
    },
    {
      icon: <Hammer className="h-8 w-8 text-orange-500" />,
      title: "3. The Build",
      description: "Our certified crew arrives on time, protects your landscaping, and installs your system.",
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-orange-500" />,
      title: "4. Protection",
      description: "We register your 50-Year Warranty and ensure you're 100% satisfied before we leave.",
    },
  ]

  return (
    <section className="py-24 bg-neutral-50 border-y border-neutral-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-bold tracking-widest uppercase text-sm">The Kelray Standard</span>
          <h2 className="text-4xl md:text-5xl font-black text-neutral-950 uppercase tracking-tight mt-2">
            How We Work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-neutral-200 -z-10" />

          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center group">
              <div className="bg-white border-2 border-neutral-100 p-6 mb-6 rounded-none shadow-lg group-hover:border-orange-500 transition-colors duration-300 z-10">
                {step.icon}
              </div>
              <h3 className="text-xl font-black uppercase text-neutral-900 mb-3">{step.title}</h3>
              <p className="text-neutral-600 text-sm leading-relaxed max-w-xs">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
