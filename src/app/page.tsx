"use client";

import React from "react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { MovingBorderContainer } from "@/components/ui/moving-border";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { Heart, Star, CheckCircle, Home as HomeIcon, Briefcase, Calendar } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const navItems = [
    { name: "Beranda", link: "#beranda", icon: <HomeIcon className="h-4 w-4 text-neutral-500 dark:text-white" /> },
    { name: "Layanan", link: "#layanan", icon: <Star className="h-4 w-4 text-neutral-500 dark:text-white" /> },
    { name: "Portofolio", link: "#portofolio", icon: <Briefcase className="h-4 w-4 text-neutral-500 dark:text-white" /> },
    { name: "Reservasi", link: "#reservasi", icon: <Calendar className="h-4 w-4 text-neutral-500 dark:text-white" /> },
  ];

  const testimonials = [
    {
      quote: "Elysian Vows mengubah imajinasi kami menjadi realitas yang jauh lebih indah dari mimpi. Detail yang sempurna dan eksekusi yang tanpa cela.",
      name: "Andi & Clarissa",
      title: "Pernikahan di Bali",
    },
    {
      quote: "Profesionalisme tingkat tinggi. Setiap detik acara terasa magis dan sangat personal. Terima kasih telah menjadikan hari kami abadi.",
      name: "Reza & Puteri",
      title: "Resepsi Mewah Jakarta",
    },
    {
      quote: "Sentuhan estetika yang luar biasa. Tim yang sangat mengerti keinginan klien high-end. Sangat direkomendasikan.",
      name: "Wijaya Family",
      title: "Private Wedding",
    },
  ];

  return (
    <main className="bg-midblack min-h-screen selection:bg-gold selection:text-white">
      <FloatingNav navItems={navItems} />

      {/* Hero Section */}
      <section id="beranda" className="relative h-screen w-full overflow-hidden">
        <AuroraBackground className="h-full">
          <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center max-w-5xl mx-auto space-y-8 pt-24 md:pt-36">
            <h1 className="text-5xl md:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-neutral-200 to-neutral-500 tracking-tight">
              Elysian Vows
            </h1>
            <div className="max-w-3xl mx-auto">
              <TextGenerateEffect words="Merangkai Janji Suci dalam Kemewahan Abadi. Wujudkan Pernikahan Impian Anda dengan Sentuhan Keanggunan yang Tak Lekang oleh Waktu." className="text-lg md:text-2xl text-neutral-200 font-light leading-relaxed" />
            </div>

            <a href="#reservasi" className="mt-12 px-8 py-4 rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-white transition duration-500 uppercase tracking-widest text-sm font-medium shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)]">
              Mulai Perjalanan Anda
            </a>
          </div>
        </AuroraBackground>
      </section>

      {/* Philosophy / Intro with Image */}
      <section className="py-32 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="relative h-[500px] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
          <div className="absolute inset-0 bg-gold/10 mix-blend-overlay z-10 pointer-events-none" />
          <Image
            src="/hero-bg.png"
            alt="Atmosphere"
            fill
            className="object-cover w-full h-full group-hover:scale-105 transition duration-1000 ease-out"
          />
        </div>
        <div className="space-y-8">
          <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">Filosofi <span className="text-gold italic">Kemewahan</span></h2>
          <p className="text-neutral-400 text-lg leading-loose font-light">
            Setiap kisah cinta adalah mahakarya yang unik. Di Elysian Vows, kami tidak sekadar mengatur acara; kami menciptakan pengalaman multisensori yang memadukan arsitektur emosi, visual sinematik, dan orkestrasi detail yang presisi. Dedikasi kami adalah untuk Anda yang menginginkan kesempurnaan tanpa kompromi.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="py-32 px-6 bg-midblack relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <h2 className="text-4xl md:text-6xl font-serif text-white">Layanan Eksklusif</h2>
            <p className="text-neutral-400 font-light">Solusi komprehensif untuk hari paling bersejarah Anda</p>
          </div>

          <BentoGrid>
            <MovingBorderContainer duration={8000} className="w-full h-full bg-slate-950/50 backdrop-blur-sm border-slate-800">
              <BentoGridItem
                title="Perencanaan Menyeluruh"
                description="Dari konsep awal hingga detik terakhir perayaan, kami menangani setiap aspek dengan presisi mutlak. Desain, logistik, dan manajemen vendor dalam satu harmoni."
                header={<div className="h-48 w-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center"><Star className="h-12 w-12 text-white/20" /></div>}
                icon={<Star className="h-6 w-6 text-gold" />}
                className="bg-transparent border-none shadow-none h-full"
              />
            </MovingBorderContainer>

            <MovingBorderContainer duration={9000} className="w-full h-full bg-slate-950/50 backdrop-blur-sm border-slate-800">
              <BentoGridItem
                title="Koordinasi Hari H"
                description="Biarkan diri Anda larut dalam kebahagiaan. Tim profesional kami akan memastikan setiap momen berjalan sesuai skenario tanpa cela sedikitpun."
                header={<div className="h-48 w-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center"><CheckCircle className="h-12 w-12 text-white/20" /></div>}
                icon={<CheckCircle className="h-6 w-6 text-gold" />}
                className="bg-transparent border-none shadow-none h-full"
              />
            </MovingBorderContainer>

            <MovingBorderContainer duration={10000} className="w-full h-full bg-slate-950/50 backdrop-blur-sm border-slate-800">
              <BentoGridItem
                title="Konsultasi Konsep"
                description="Eksplorasi visual dan tematik untuk menemukan identitas pernikahan Anda. Kami menerjemahkan impian abstrak menjadi desain nyata yang memukau."
                header={<div className="h-48 w-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center"><Heart className="h-12 w-12 text-white/20" /></div>}
                icon={<Heart className="h-6 w-6 text-gold" />}
                className="bg-transparent border-none shadow-none h-full"
              />
            </MovingBorderContainer>
          </BentoGrid>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-grid-white/[0.02] relative border-y border-white/5">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif text-white">Apa Kata Mereka</h2>
        </div>
        <InfiniteMovingCards items={testimonials} direction="right" speed="slow" />
      </section>

      {/* Portfolio Section */}
      <section id="portofolio" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-serif text-center text-white mb-24">Galeri Kenangan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1511285560982-1356c11d4606?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1520342868574-5fa3804e551c?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1519225427676-c7f4cbc4271f?q=80&w=800&auto=format&fit=crop"
            ].map((src, i) => (
              <div key={i} className="relative group overflow-hidden rounded-sm aspect-[4/5] bg-slate-900 cursor-pointer">
                <div className={`absolute inset-0 bg-neutral-800 transition-all duration-700 opacity-80 group-hover:scale-105`}
                  style={{ backgroundImage: `url('${src}')`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'grayscale(20%) brightness(0.8)' }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/0 transition duration-500" />

                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
                  <span className="text-gold font-serif italic text-2xl mb-2">Momen Indah</span>
                  <span className="text-white text-xs tracking-widest uppercase">Lihat Detail</span>
                </div>
                <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/50 transition duration-500 m-4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="reservasi" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto bg-slate-950 p-10 md:p-16 rounded-3xl border border-white/10 backdrop-blur-xl relative z-10 shadow-2xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Mulai Konsultasi Eksklusif</h2>
            <p className="text-neutral-400">Hubungi kami untuk merencanakan pertemuan privat.</p>
          </div>

          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col space-y-3">
                <label className="text-xs font-bold tracking-widest text-neutral-500 uppercase">Nama Lengkap</label>
                <input type="text" className="bg-white/5 border border-white/10 rounded-none px-4 py-4 text-white focus:outline-none focus:bg-white/10 focus:border-gold/50 transition-all duration-300" placeholder="Nama Anda" />
              </div>
              <div className="flex flex-col space-y-3">
                <label className="text-xs font-bold tracking-widest text-neutral-500 uppercase">Alamat Email</label>
                <input type="email" className="bg-white/5 border border-white/10 rounded-none px-4 py-4 text-white focus:outline-none focus:bg-white/10 focus:border-gold/50 transition-all duration-300" placeholder="email@contoh.com" />
              </div>
            </div>
            <div className="flex flex-col space-y-3">
              <label className="text-xs font-bold tracking-widest text-neutral-500 uppercase">Detail Rencana Pernikahan</label>
              <textarea className="bg-white/5 border border-white/10 rounded-none px-4 py-4 text-white focus:outline-none focus:bg-white/10 focus:border-gold/50 transition-all duration-300 h-40 resize-none" placeholder="Ceritakan lokasi impian, jumlah tamu, dan preferensi gaya Anda..." />
            </div>
            <button type="button" className="w-full bg-gold text-slate-900 font-bold py-5 rounded-none hover:bg-white hover:text-black transition duration-300 uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(212,175,55,0.2)]">
              Kirim Permintaan
            </button>
          </form>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5 bg-black text-center text-neutral-600">
        <p className="font-serif italic text-lg mb-4 text-neutral-500">Elysian Vows</p>
        <p className="text-sm">© 2026 Elysian Vows. All rights reserved.</p>
      </footer>
    </main>
  );
}
