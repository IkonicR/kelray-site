"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Shield, Ruler, AlertCircle, Calculator as CalculatorIcon, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

export default function CalculatorPage() {
  const [activeTab, setActiveTab] = useState<"roof" | "siding">("roof")
  const [sqFootage, setSqFootage] = useState<number>(2000)
  const [complexity, setComplexity] = useState<number>(1) // 0: Simple, 1: Average, 2: Complex
  const [material, setMaterial] = useState<number>(1) // 0: Basic, 1: Architectural, 2: Premium

  const calculateCost = () => {
    // Base rates per sq ft (Example numbers - adjust as needed)
    const baseRate = activeTab === "roof" ? 4.5 : 6.0 
    
    // Multipliers
    const complexityMultipliers = [1.0, 1.2, 1.5]
    const materialMultipliers = [1.0, 1.3, 1.8]

    const total = sqFootage * baseRate * complexityMultipliers[complexity] * materialMultipliers[material]
    
    return {
      min: Math.round(total * 0.9),
      max: Math.round(total * 1.1)
    }
  }

  const cost = calculateCost()

  return (
    <div className="bg-white min-h-screen pt-20">
      <section className="bg-neutral-950 text-white py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 carbon-fiber-pattern-dark" />
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Project Estimator
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto font-light">
            Get a rough idea of what your project might cost. Note: This is an estimate, not a final quote.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Calculator Controls */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tabs */}
            <div className="flex border-b-2 border-neutral-200">
              <button 
                onClick={() => setActiveTab("roof")}
                className={cn(
                  "flex-1 py-4 text-lg font-black uppercase tracking-widest transition-colors border-b-4 -mb-1",
                  activeTab === "roof" ? "border-orange-600 text-neutral-900" : "border-transparent text-neutral-400 hover:text-neutral-600"
                )}
              >
                Roofing
              </button>
              <button 
                onClick={() => setActiveTab("siding")}
                className={cn(
                  "flex-1 py-4 text-lg font-black uppercase tracking-widest transition-colors border-b-4 -mb-1",
                  activeTab === "siding" ? "border-orange-600 text-neutral-900" : "border-transparent text-neutral-400 hover:text-neutral-600"
                )}
              >
                Siding
              </button>
            </div>

            <div className="space-y-8 p-8 bg-neutral-50 border border-neutral-200">
               {/* Square Footage */}
               <div className="space-y-4">
                 <div className="flex justify-between items-center">
                   <Label className="text-lg font-bold uppercase text-neutral-900">Home Size (Sq Ft)</Label>
                   <span className="text-orange-600 font-black text-2xl">{sqFootage.toLocaleString()}</span>
                 </div>
                 <Slider 
                   defaultValue={[2000]} 
                   min={800} 
                   max={5000} 
                   step={100} 
                   onValueChange={(val) => setSqFootage(val[0])}
                   className="py-4"
                 />
                 <p className="text-sm text-neutral-500">Drag to adjust the square footage of your home.</p>
               </div>

               {/* Complexity */}
               <div className="space-y-4">
                 <Label className="text-lg font-bold uppercase text-neutral-900">Complexity</Label>
                 <div className="grid grid-cols-3 gap-4">
                   {["Simple", "Average", "Complex"].map((label, i) => (
                     <button
                       key={label}
                       onClick={() => setComplexity(i)}
                       className={cn(
                         "py-3 border-2 font-bold uppercase tracking-wider text-sm transition-all",
                         complexity === i 
                           ? "border-orange-600 bg-orange-600 text-white" 
                           : "border-neutral-300 bg-white text-neutral-500 hover:border-neutral-400"
                       )}
                     >
                       {label}
                     </button>
                   ))}
                 </div>
                 <p className="text-sm text-neutral-500">
                   {complexity === 0 && "Simple gable roof, easy access."}
                   {complexity === 1 && "A few hips and valleys, standard pitch."}
                   {complexity === 2 && "Steep pitch, multiple dormers, complex angles."}
                 </p>
               </div>

               {/* Material Quality */}
               <div className="space-y-4">
                 <Label className="text-lg font-bold uppercase text-neutral-900">Material Grade</Label>
                 <div className="grid grid-cols-3 gap-4">
                   {["Basic", "Standard", "Premium"].map((label, i) => (
                     <button
                       key={label}
                       onClick={() => setMaterial(i)}
                       className={cn(
                         "py-3 border-2 font-bold uppercase tracking-wider text-sm transition-all",
                         material === i 
                           ? "border-orange-600 bg-orange-600 text-white" 
                           : "border-neutral-300 bg-white text-neutral-500 hover:border-neutral-400"
                       )}
                     >
                       {label}
                     </button>
                   ))}
                 </div>
                 <p className="text-sm text-neutral-500">
                   {activeTab === "roof" 
                     ? (material === 0 ? "3-Tab Shingles" : material === 1 ? "Architectural Shingles" : "Premium Designer/Metal")
                     : (material === 0 ? "Standard Vinyl" : material === 1 ? "Insulated Vinyl/Board" : "Fiber Cement (Hardie)")
                   }
                 </p>
               </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-neutral-950 text-white p-8 border-t-4 border-orange-600 shadow-2xl">
               <div className="flex items-center justify-center mb-6">
                 <div className="h-16 w-16 bg-orange-600 rounded-full flex items-center justify-center">
                   <CalculatorIcon className="h-8 w-8 text-white" />
                 </div>
               </div>
               <h3 className="text-center text-xl font-bold uppercase tracking-widest mb-2 text-neutral-400">Estimated Range</h3>
               <div className="text-center mb-8">
                 <span className="text-4xl md:text-5xl font-black text-white tracking-tight">
                   ${cost.min.toLocaleString()} - ${cost.max.toLocaleString()}
                 </span>
               </div>
               
               <div className="space-y-4 mb-8 text-sm text-neutral-400 border-t border-white/10 pt-6">
                 <div className="flex justify-between">
                   <span>Based on:</span>
                   <span className="text-white font-bold">{sqFootage} sq ft</span>
                 </div>
                 <div className="flex justify-between">
                   <span>Complexity:</span>
                   <span className="text-white font-bold">{["Low", "Medium", "High"][complexity]}</span>
                 </div>
                 <div className="flex justify-between">
                   <span>Materials:</span>
                   <span className="text-white font-bold">{["Economy", "Standard", "Premium"][material]}</span>
                 </div>
               </div>

               <div className="bg-orange-600/10 border border-orange-600/30 p-4 mb-6 flex items-start gap-3">
                 <AlertCircle className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                 <p className="text-xs text-orange-200">
                   *This calculator provides a rough estimate only. Actual costs depend on site inspection, waste factor, and specific material choices.
                 </p>
               </div>

               <Button className="w-full bg-orange-600 hover:bg-white hover:text-black text-white h-14 text-lg font-black uppercase tracking-widest rounded-none transition-all border-2 border-transparent hover:border-white">
                 Lock In This Price
               </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}