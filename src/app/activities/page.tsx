"use client";

import { motion } from "framer-motion";
import { Zap, Trees, Heart, Compass, Tent, Award } from "lucide-react";
import Image from "next/image";

const ACTIVITIES = [
  {
    title: "Training Programs",
    icon: Compass,
    desc: "Comprehensive modules for Cub Scouts, Scouts, and Rovers, including woodcraft, survival skills, and first aid.",
    image: "https://images.unsplash.com/photo-1526772662000-3f88f10c053b?auto=format&fit=crop&q=80"
  },
  {
    title: "Community Service",
    icon: Heart,
    desc: "Regular initiatives for cleanliness (Swachh Bharat), literacy campaigns, and disaster relief support.",
    image: "https://images.unsplash.com/photo-1559024094-4a1e4495c3c1?auto=format&fit=crop&q=80"
  },
  {
    title: "Eco Camps",
    icon: Trees,
    desc: "Nature awareness camps focused on environmental conservation and sustainable living practices.",
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&q=80"
  },
  {
    title: "Adventure Activities",
    icon: Zap,
    desc: "Trekking, rock climbing, and outdoor challenges designed to build resilience and teamwork.",
    image: "https://images.unsplash.com/photo-1533240332313-0db49b459ad0?auto=format&fit=crop&q=80"
  }
];

export default function ActivitiesPage() {
  return (
    <div className="pt-24 min-h-screen">
      <section className="relative py-32 px-6 overflow-hidden bg-primary">
        <div className="max-w-7xl mx-auto relative z-10 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Programs & Activities
          </motion.h1>
          <p className="max-w-2xl mx-auto text-slate-300 text-lg">
            From survival skills to social service, we provide a platform for holistic growth and adventure.
          </p>
        </div>
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <Image 
            src="https://images.unsplash.com/photo-1496307653780-42ee777d4833?auto=format&fit=crop&q=80" 
            alt="Activities BG" 
            fill 
            className="object-cover"
          />
        </div>
      </section>

      {/* Grid of Activities */}
      <section className="section-padding bg-zinc-50">
        <div className="max-w-7xl mx-auto space-y-24">
          {ACTIVITIES.map((activity, idx) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center`}
            >
              <div className="w-full lg:w-1/2 relative h-[400px] rounded-[2rem] overflow-hidden shadow-2xl">
                <Image
                  src={activity.image}
                  alt={activity.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="w-full lg:w-1/2 flex flex-col items-start">
                <div className="w-16 h-16 bg-white shadow-lg rounded-2xl flex items-center justify-center mb-8 text-primary">
                  <activity.icon className="w-8 h-8" />
                </div>
                <h2 className="text-4xl font-bold mb-6 text-primary">{activity.title}</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8 text-left">
                  {activity.desc}
                </p>
                <div className="flex flex-wrap gap-4">
                  <span className="px-5 py-2 bg-white border rounded-full text-sm font-bold text-primary">Certified Tutors</span>
                  <span className="px-5 py-2 bg-white border rounded-full text-sm font-bold text-primary">Safe Environment</span>
                  <span className="px-5 py-2 bg-white border rounded-full text-sm font-bold text-primary">All Ages</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Specialty Training */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Specialty Training Camps</h2>
          <p className="text-muted-foreground">Advanced programs for dedicated scouts and guides.</p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Rajya Puraskar", icon: Award, desc: "The highest award at the state level, recognizing exceptional scouting achievements." },
            { title: "Rover/Ranger Meet", icon: Tent, desc: "Gathering of senior scouts to discuss social issues and advanced survival." },
            { title: "First Aid Masterclass", icon: Heart, desc: "Intensive training in emergency response and life-saving techniques." }
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -10 }}
              className="p-8 border rounded-3xl bg-white hover:border-accent hover:shadow-xl transition-all"
            >
              <item.icon className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-4 text-primary">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
