"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Users, Target, Zap, Image as LucideImage } from "lucide-react";


export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <Image
            src="https://images.unsplash.com/photo-1506466010722-395ee2bef877?auto=format&fit=crop&q=80"
            alt="Scouting Hero"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest uppercase bg-accent text-accent-foreground rounded-full">
              Established 1928
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              Empowering Youth for a <span className="text-accent underline decoration-primary">Better Tomorrow</span>
            </h1>
            <p className="text-lg md:text-xl mb-12 text-slate-200 max-w-2xl mx-auto leading-relaxed">
              Join the Hindustan Scouts & Guides Association – where character building, 
              leadership training, and community service come together to shape the citizens of the future.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/about"
                className="group w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold rounded-full flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-xl"
              >
                Learn Our History
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold rounded-full hover:bg-white hover:text-primary transition-all shadow-lg"
              >
                Join Support
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="section-padding bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary leading-tight">
              Scouting is Not Just an Activity, <br /> 
              <span className="text-accent italic">It&apos;s a Way of Life</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Under the leadership of Pt. Madan Mohan Malviya and other national pioneers, 
              we have been fostering the spirit of patriotism, discipline, and brotherhood for decades. 
              Our mission is to uplift the soul and build perfect human beings from childhood.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className="flex flex-col gap-2">
                <span className="text-3xl font-extrabold text-primary">1M+</span>
                <span className="text-sm text-muted-foreground uppercase tracking-widest font-bold">Total Members</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-3xl font-extrabold text-primary">28+</span>
                <span className="text-sm text-muted-foreground uppercase tracking-widest font-bold">State Units</span>
              </div>
            </div>
            <Link href="/about" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Discover More About Us <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80"
              alt="Team Activities"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-secondary/30">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We are guided by principles that have stood the test of time, focusing on character and contribution.
            </p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-white rounded-[2rem] shadow-xl hover:shadow-2xl transition-all border-b-8 border-accent group"
          >
            <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Shield className="w-8 h-8 text-accent-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-6 text-primary">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed italic text-lg text-left">
              &quot;To contribute to the mental, physical, and spiritual development of youth to make them complete and perfect human beings through scouting and guiding.&quot;
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-10 bg-white rounded-[2rem] shadow-xl hover:shadow-2xl transition-all border-b-8 border-primary group"
          >
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-6 text-primary">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed text-left">
              To create an educational environment that open for all without distinction of origin, race, or creed, enabling young people to undertake activities relating to community development, social service, adventure, and leadership.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Sections Quick Links */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link href="/leadership" className="group p-8 bg-zinc-50 rounded-2xl border hover:bg-white hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Users className="w-6 h-6 text-primary group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold mb-2 text-primary">Leadership</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">Meet our dedicated commissioners and representatives.</p>
            </Link>
            
            <Link href="/activities" className="group p-8 bg-zinc-50 rounded-2xl border hover:bg-white hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Zap className="w-6 h-6 text-primary group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold mb-2 text-primary">Activities</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">Explore training camps, community service and events.</p>
            </Link>

            <Link href="/gallery" className="group p-8 bg-zinc-50 rounded-2xl border hover:bg-white hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <LucideImage className="w-6 h-6 text-primary group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold mb-2 text-primary">Gallery</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">A visual journey through our camps and celebrations.</p>
            </Link>


            <Link href="/contact" className="group p-8 bg-zinc-50 rounded-2xl border hover:bg-white hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Shield className="w-6 h-6 text-primary group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold mb-2 text-primary">Contact</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">Get in touch with our national headquarters in Delhi.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


