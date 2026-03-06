"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import { ORGANIZATION_DETAILS } from "@/constants";

export default function ContactPage() {
  return (
    <div className="pt-24 min-h-screen">
      <section className="bg-primary py-24 px-6 text-center text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
        
        <div className="relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold mb-6"
          >
            Get In Touch
          </motion.h1>
          <p className="max-w-2xl mx-auto text-slate-300 text-lg">
            Have questions about registration or activities? Our team is here to help you.
          </p>
        </div>
      </section>

      <section className="section-padding max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-primary mb-8 flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-accent" />
              Contact Information
            </h2>
            <p className="text-muted-foreground mb-12 text-lg">
              Feel free to visit our national headquarters or reach out via phone or email.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 p-6 rounded-3xl bg-secondary/20 border-l-4 border-accent">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Our Office</h4>
                  <p className="text-muted-foreground text-sm">{ORGANIZATION_DETAILS.address}</p>
                </div>
              </div>

              <div className="flex gap-6 p-6 rounded-3xl bg-secondary/20 border-l-4 border-primary">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Phone Number</h4>
                  <p className="text-muted-foreground text-sm">{ORGANIZATION_DETAILS.phone}</p>
                </div>
              </div>

              <div className="flex gap-6 p-6 rounded-3xl bg-secondary/20 border-l-4 border-blue-500">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Email Address</h4>
                  <p className="text-muted-foreground text-sm">{ORGANIZATION_DETAILS.email}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-[3rem] shadow-2xl border"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary ml-2 italic">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full px-6 py-4 bg-zinc-50 border rounded-2xl focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary ml-2 italic">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full px-6 py-4 bg-zinc-50 border rounded-2xl focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-primary ml-2 italic">Subject</label>
                <select className="w-full px-6 py-4 bg-zinc-50 border rounded-2xl focus:ring-2 focus:ring-primary focus:outline-none transition-all appearance-none cursor-pointer">
                  <option>General Inquiry</option>
                  <option>New Registration</option>
                  <option>Event Participation</option>
                  <option>Donation / Support</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-primary ml-2 italic">Your Message</label>
                <textarea 
                  rows={5} 
                  placeholder="How can we help you?"
                  className="w-full px-6 py-4 bg-zinc-50 border rounded-2xl focus:ring-2 focus:ring-primary focus:outline-none transition-all resize-none"
                />
              </div>

              <button className="w-full py-5 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 flex items-center justify-center gap-3 shadow-xl hover:shadow-primary/20 transition-all">
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] w-full bg-zinc-200 mt-20 relative grayscale hover:grayscale-0 transition-all">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
            <p className="font-bold text-primary">Map View of National Headquarters</p>
            <p className="text-sm text-muted-foreground">Rohini, Delhi-110085</p>
          </div>
        </div>
      </section>
    </div>
  );
}
