import Link from "next/link"
import { Facebook, Mail, MapPin, Phone, ArrowRight, Shield, Hammer } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="text-3xl font-black tracking-tighter uppercase leading-none text-white">
                Kelray
              </span>
              <span className="text-sm font-bold tracking-[0.3em] text-orange-500 uppercase leading-none">
                Construction
              </span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
              Metro Detroit's most trusted family-owned exterior construction company. 
              Building with integrity and delivering 50-year protection since 1992.
            </p>
            <div className="flex items-center space-x-4">
               <a 
                 href="https://www.facebook.com/KelrayConstruction" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="h-10 w-10 bg-neutral-900 flex items-center justify-center hover:bg-primary hover:text-black transition-all duration-300 group"
               >
                 <Facebook className="h-5 w-5 text-neutral-400 group-hover:text-black" />
               </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-widest text-white">Services</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/services#roofing" className="group flex items-center text-neutral-400 hover:text-orange-500 transition-colors">
                  <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-orange-500" />
                  Roofing Systems
                </Link>
              </li>
              <li>
                <Link href="/services#siding" className="group flex items-center text-neutral-400 hover:text-orange-500 transition-colors">
                  <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-orange-500" />
                  Siding & Trim
                </Link>
              </li>
              <li>
                <Link href="/services#wood-repair" className="group flex items-center text-neutral-400 hover:text-orange-500 transition-colors">
                  <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-orange-500" />
                  Structural Wood Repair
                </Link>
              </li>
              <li>
                <Link href="/services" className="group flex items-center text-neutral-400 hover:text-orange-500 transition-colors">
                  <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-orange-500" />
                  Gutters & Soffit
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-widest text-white">Company</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/about" className="text-neutral-400 hover:text-white transition-colors">Our Story</Link>
              </li>
              <li>
                <Link href="/projects" className="text-neutral-400 hover:text-white transition-colors">Recent Projects</Link>
              </li>
              <li>
                <Link href="/contact" className="text-neutral-400 hover:text-white transition-colors">Get a Quote</Link>
              </li>
              <li>
                <Link href="/calculator" className="text-neutral-400 hover:text-white transition-colors">Cost Estimator</Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-widest text-white">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-orange-500 shrink-0" />
                <span className="text-neutral-400 text-sm">
                  Macomb, MI<br/>
                  Serving the entire Metro Detroit Area
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-orange-500 shrink-0" />
                <a href="tel:5865664037" className="text-white font-bold hover:text-orange-500 transition-colors">
                  (586) 566-4037
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-orange-500 shrink-0" />
                <a href="mailto:scott646@hotmail.com" className="text-neutral-400 hover:text-white transition-colors text-sm">
                  scott646@hotmail.com
                </a>
              </li>
            </ul>
             <div className="pt-4">
                 <div className="inline-flex items-center space-x-2 border border-white/20 px-4 py-2 rounded-sm bg-white/5">
                    <Shield className="h-4 w-4 text-orange-500" />
                    <span className="text-xs font-bold text-white uppercase">Licensed & Insured</span>
                 </div>
             </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-neutral-500 text-xs uppercase tracking-wider">
            &copy; {new Date().getFullYear()} Kelray Construction. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-xs text-neutral-500 uppercase tracking-wider">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <span className="text-neutral-700">|</span>
            <span className="text-neutral-600">Built by Vibe Coder</span>
          </div>
        </div>
      </div>
    </footer>
  )
}