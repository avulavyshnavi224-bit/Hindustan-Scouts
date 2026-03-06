"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { History, Target, Eye, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-24 min-h-screen">
      {/* Page Header */}
      <section className="bg-primary py-20 px-6 text-center text-white">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          About Our Association
        </motion.h1>
        <p className="max-w-2xl mx-auto text-slate-300">
          Rooted in tradition, building the future. Discover the legacy of Hindustan Scouts & Guides.
        </p>
      </section>

      {/* History Section */}
      <section className="section-padding max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6 text-accent">
              <History className="w-8 h-8" />
              <h2 className="text-3xl font-bold text-primary">Our Rich History</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Scouting came to India in 1909, but for several years, it was reserved exclusively for European 
                and Anglo-Indian children. In 1921, despite the request of Indian leaders like Pt. Madan Mohan Malviya, 
                the doors remained closed to Indian youth.
              </p>
              <p>
                This led to a surge of Indian-led scouting movements across the country. In 1928, these groups 
                unified under one banner: <strong className="text-primary italic">Hindustan Scouts Association</strong>. 
                Founded by visionaries like Pt. Madan Mohan Malviya, Pt. Shri Ram Bajpai, and Pt. Hridya Nath Kunjroo, 
                we became the first truly national scouting organization for Indians.
              </p>
              <p>
                Over the decades, we have evolved while staying true to our core principles. Today, we are 
                registered under the Societies Registration Act and continue our mission as a non-political, 
                non-sectarian, and non-profitable educational organization.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg transform translate-y-8">
              <Image 
                src="https://images.unsplash.com/photo-1544928147-7972fc44099e?auto=format&fit=crop&q=80" 
                alt="Vintage Scouting" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
              <Image 
                src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80" 
                alt="Modern Camps" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg transform -translate-y-8">
              <Image 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80" 
                alt="Community Service" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
              <Image 
                src="https://images.unsplash.com/photo-1472653431158-6364773b2a56?auto=format&fit=crop&q=80" 
                alt="Awards" 
                fill 
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission Detailed */}
      <section className="bg-secondary/20 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                title: "Our Vision", 
                icon: Eye, 
                desc: "To be the premier youth development organization in India, producing disciplined, patriotic, and spiritually grounded citizens who lead by example.",
                color: "bg-accent"
              },
              { 
                title: "Our Mission", 
                icon: Target, 
                desc: "To contribute to the education of young people through a value system based on the Scout Promise and Law, to help build a better world.",
                color: "bg-primary"
              },
              { 
                title: "Our Purpose", 
                icon: Award, 
                desc: "Contributing to the mental, physical, and spiritual development of youth to make them complete and perfect human beings.",
                color: "bg-blue-600"
              }
            ].map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-xl flex flex-col items-center text-center group hover:-translate-y-2 transition-transform"
              >
                <div className={`w-16 h-16 ${card.color} text-white rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform`}>
                  <card.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary">{card.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fundamental Principles */}
      <section className="section-padding max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-primary">Fundamental Principles</h2>
        <div className="space-y-6">
          {[
            { title: "Duty to God", desc: "Adherence to spiritual principles, loyalty to the religion that expresses them, and acceptance of the duties resulting therefrom." },
            { title: "Duty to Others", desc: "Loyalty to one's country in harmony with the promotion of local, national, and international peace, understanding, and cooperation." },
            { title: "Duty to Self", desc: "Responsibility for the development of oneself to the highest potential." }
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex gap-6 p-6 border rounded-2xl bg-white hover:border-primary transition-colors"
            >
              <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center font-bold text-primary shrink-0">
                {idx + 1}
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-primary">{item.title}</h4>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
