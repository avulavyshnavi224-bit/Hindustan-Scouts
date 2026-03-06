"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const IMAGES = [
  { id: 1, src: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&q=80", title: "Camping Adventure", category: "Camps" },
  { id: 2, src: "https://images.unsplash.com/photo-1526772662000-3f88f10c053b?auto=format&fit=crop&q=80", title: "Survival Training", category: "Training" },
  { id: 3, src: "https://images.unsplash.com/photo-1559024094-4a1e4495c3c1?auto=format&fit=crop&q=80", title: "Community Help", category: "Social Service" },
  { id: 4, src: "https://images.unsplash.com/photo-1533240332313-0db49b459ad0?auto=format&fit=crop&q=80", title: "Mountain Trek", category: "Camps" },
  { id: 5, src: "https://images.unsplash.com/photo-1528605248644-14dd04cb220d?auto=format&fit=crop&q=80", title: "Group Celebration", category: "Events" },
  { id: 6, src: "https://images.unsplash.com/photo-1506466010722-395ee2bef877?auto=format&fit=crop&q=80", title: "Scout Drills", category: "Training" },
  { id: 7, src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80", title: "Annual Meetup", category: "Events" },
  { id: 8, src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80", title: "Evening Fire", category: "Camps" },
];

const CATEGORIES = ["All", "Camps", "Training", "Social Service", "Events"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");

  const filteredImages = filter === "All" 
    ? IMAGES 
    : IMAGES.filter(img => img.category === filter);

  return (
    <div className="pt-24 min-h-screen pb-20">
      <section className="bg-primary/5 py-24 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-primary mb-6">Our Visual Journey</h1>
        <p className="max-w-2xl mx-auto text-muted-foreground">
          Capturing the spirit of scouting through camps, service, and togetherness.
        </p>
      </section>

      {/* Filter Buttons */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-2 rounded-full font-bold transition-all ${
                filter === cat 
                  ? "bg-primary text-white shadow-lg scale-105" 
                  : "bg-white text-primary border border-primary/20 hover:border-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-like Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredImages.map((image) => (
            <motion.div
              layout
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative group h-80 rounded-3xl overflow-hidden shadow-lg"
            >
              <Image
                src={image.src}
                alt={image.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8 text-white">
                <span className="text-xs uppercase tracking-widest text-accent mb-2 font-bold">{image.category}</span>
                <h3 className="text-xl font-bold">{image.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-accent/20 mt-20 text-center">
        <h2 className="text-3xl font-bold text-primary mb-6">Have Photos to Share?</h2>
        <p className="text-muted-foreground mb-8">Send us your troop photos to be featured on our official website.</p>
        <button className="px-10 py-4 bg-primary text-white font-bold rounded-full hover:shadow-xl transition-all">
          Upload Content
        </button>
      </section>
    </div>
  );
}
