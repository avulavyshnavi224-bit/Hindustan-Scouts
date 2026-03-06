"use client";

import { motion } from "framer-motion";
import { User, ShieldCheck, Mail, Linkedin } from "lucide-react";
import Image from "next/image";

const LEADERS = [
  {
    name: "Dr. K.K. Pradhan",
    role: "National Chairman",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80",
    bio: "Visionary leader dedicated to youth development and national integrity through scouting."
  },
  {
    name: "Mr. Girish Juyal",
    role: "National Secretary",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80",
    bio: "Managing national operations and ensuring the association's growth across all state units."
  },
  {
    name: "Sh. Anil Pratham",
    role: "National Chief Commissioner",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80",
    bio: "Overseeing field activities, training camps, and international relations for our scouts."
  }
];

export default function LeadershipPage() {
  return (
    <div className="pt-24 min-h-screen pb-20">
      <section className="bg-primary/5 py-24 px-6 text-center">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-primary font-bold tracking-widest uppercase text-sm mb-4 inline-block"
        >
          Our Guardians
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold text-primary mb-6"
        >
          Leadership & Structure
        </motion.h1>
        <p className="max-w-3xl mx-auto text-muted-foreground text-lg leading-relaxed">
          The Hindustan Scouts & Guides Association is guided by a national body of experienced 
          educators, administrators, and social workers committed to the scouting mission.
        </p>
      </section>

      {/* National Leadership */}
      <section className="section-padding max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-16 flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-accent" />
          National Body
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {LEADERS.map((leader, idx) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border"
            >
              <div className="relative h-80 w-full overflow-hidden">
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-bold text-white">{leader.name}</h3>
                  <p className="text-accent font-medium mb-2">{leader.role}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="text-muted-foreground mb-8 italic">
                  &quot;{leader.bio}&quot;
                </p>
                <div className="flex gap-4">
                  <button className="p-2 rounded-full bg-zinc-100 hover:bg-primary hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded-full bg-zinc-100 hover:bg-primary hover:text-white transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Organizational Structure */}
      <section className="bg-zinc-50 py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-primary mb-8">Our Hierarchy</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                We operate through a well-defined structure from the National Headquarters (NHQ) 
                to State, District, and Local units. This ensures consistency in training and 
                efficient delivery of community service programs.
              </p>
              <div className="space-y-4">
                {[
                  "National Headquarters (Delhi)",
                  "State Associations (28+ Units)",
                  "District Committees",
                  "Local Groups & Units",
                  "Scout Troops / Guide Companies"
                ].map((step, idx) => (
                  <div key={step} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border-l-4 border-accent">
                    <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                      {idx + 1}
                    </span>
                    <span className="font-bold text-primary">{step}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-10 bg-primary rounded-[3rem] text-white"
            >
              <h3 className="text-2xl font-bold mb-6">State Representatives</h3>
              <p className="text-slate-200 mb-8">
                Our State Units are led by distinguished individuals. For example, in West Bengal, 
                the <strong className="text-accent">Honorable Governor Dr. C.V. Ananda Bose</strong> serves as the Chief Patron.
              </p>
              <button className="w-full py-4 bg-accent text-primary font-bold rounded-2xl hover:scale-105 transition-transform">
                View Full State Directory
              </button>
              
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
