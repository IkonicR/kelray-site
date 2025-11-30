"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-neutral-950 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/contact-hero.jpg')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Get A Free Quote
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto font-light">
            Tell us about your project. We'll give you an honest price.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-neutral-50 p-8 md:p-12 border border-neutral-200 shadow-xl">
              <h2 className="text-3xl font-black uppercase text-neutral-900 mb-8">Send Us A Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="uppercase font-bold text-xs tracking-wider text-neutral-500">First Name</Label>
                    <Input id="firstName" placeholder="JOHN" className="bg-white border-neutral-300 h-12 rounded-none focus:ring-orange-500" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="uppercase font-bold text-xs tracking-wider text-neutral-500">Last Name</Label>
                    <Input id="lastName" placeholder="DOE" className="bg-white border-neutral-300 h-12 rounded-none focus:ring-orange-500" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="uppercase font-bold text-xs tracking-wider text-neutral-500">Email Address</Label>
                  <Input id="email" type="email" placeholder="JOHN@EXAMPLE.COM" className="bg-white border-neutral-300 h-12 rounded-none focus:ring-orange-500" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="uppercase font-bold text-xs tracking-wider text-neutral-500">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="(555) 123-4567" className="bg-white border-neutral-300 h-12 rounded-none focus:ring-orange-500" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service" className="uppercase font-bold text-xs tracking-wider text-neutral-500">Service Needed</Label>
                  <select id="service" className="flex h-12 w-full rounded-none border border-neutral-300 bg-white px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option>Select a Service...</option>
                    <option>Roof Replacement</option>
                    <option>Roof Repair</option>
                    <option>Siding Installation</option>
                    <option>Wood/Trim Repair</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="uppercase font-bold text-xs tracking-wider text-neutral-500">Project Details</Label>
                  <Textarea id="message" placeholder="Describe your problem or project..." rows={4} className="bg-white border-neutral-300 rounded-none focus:ring-orange-500" />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-orange-500 text-black h-14 text-lg font-black uppercase tracking-widest rounded-none shadow-lg">
                  Submit Request
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-12 py-8">
              <div>
                <h3 className="text-2xl font-black uppercase text-neutral-900 mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Phone className="h-6 w-6 text-orange-500 mt-1" />
                    <div>
                      <p className="font-bold text-neutral-900 uppercase tracking-wide">Phone</p>
                      <a href="tel:5865664037" className="text-neutral-600 hover:text-orange-600 text-lg">(586) 566-4037</a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Mail className="h-6 w-6 text-orange-500 mt-1" />
                    <div>
                      <p className="font-bold text-neutral-900 uppercase tracking-wide">Email</p>
                      <a href="mailto:scott646@hotmail.com" className="text-neutral-600 hover:text-orange-600 text-lg">scott646@hotmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-orange-500 mt-1" />
                    <div>
                      <p className="font-bold text-neutral-900 uppercase tracking-wide">Service Area</p>
                      <p className="text-neutral-600">Macomb, MI & Surrounding Metro Detroit Area</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-neutral-900 text-white p-8">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="h-6 w-6 text-orange-500" />
                  <h4 className="font-bold uppercase tracking-wide">Business Hours</h4>
                </div>
                <ul className="space-y-2 text-neutral-300">
                  <li className="flex justify-between"><span>Mon - Fri:</span> <span>8:00 AM - 6:00 PM</span></li>
                  <li className="flex justify-between"><span>Saturday:</span> <span>9:00 AM - 2:00 PM</span></li>
                  <li className="flex justify-between"><span className="text-orange-500">Sunday:</span> <span>Closed</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}