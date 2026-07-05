import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Phone, MapPin, Zap, Crosshair, Package, Shield, ChevronRight } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';

import orbitLogo from '@assets/image_1783279173491.png';
import sampleDesigns from '@assets/629077422_122121679953068934_7609717224407625675_n_1783280193778.jpg';
import sample1 from '@assets/622372817_122120236839068934_3517249956957927798_n_1783280464728.jpg';
import sample2 from '@assets/628203262_122121685587068934_956226222883194772_n_1783280515133.jpg';
import sample3 from '@assets/629221924_122121685881068934_8419558761663712842_n_1783280515134.jpg';
import sample4 from '@assets/626774440_122121450867068934_3353608719636182174_n_1783280515135.jpg';

// Motion variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      {/* 1. Hero / Opening Scene */}
      <section className="relative h-[100dvh] flex flex-col items-center justify-center bg-noise overflow-hidden">
        {/* Subtle radial gradient to frame the logo */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_60%)] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center text-center px-4"
        >
          <img 
            src={orbitLogo} 
            alt="Orbit Steel Logo" 
            className="w-64 md:w-80 lg:w-96 mb-6 drop-shadow-2xl"
          />
          <h1 className="text-5xl md:text-7xl font-bold font-display tracking-[0.1em] text-foreground mb-4 drop-shadow-lg">
            ORBIT STEEL
          </h1>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <p className="text-xl md:text-2xl font-light tracking-[0.2em] text-muted-foreground uppercase max-w-2xl mx-auto border-t border-b border-border/50 py-4 px-6 relative overflow-hidden">
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-[shimmer_3s_infinite]" />
              Industrial Precision • Uncompromising Quality
            </p>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* 2. Contact Info Bar */}
      <section className="border-y border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8 text-sm md:text-base">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-full">
                <Phone className="w-4 h-4 text-primary" />
              </div>
              <span className="font-display tracking-widest text-lg">01714-038082</span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="bg-[#25D366]/10 p-2 rounded-full">
                <SiWhatsapp className="w-4 h-4 text-[#25D366]" />
              </div>
              <span className="font-display tracking-widest text-lg">01714-038082</span>
            </div>

            <div className="flex items-center gap-3 text-muted-foreground max-w-md text-center md:text-right">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span>Block-B, Plot 5 Road 4, Adabor, Mohammadpur, Dhaka-1207, Bangladesh</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-32 px-4 lg:px-8 relative bg-noise">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8 laser-line pb-8"
          >
            <div>
              <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-4">Core Capabilities</h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                Operating advanced industrial machinery to deliver perfectly cut components and custom metal structures.
              </p>
            </div>
            <div className="text-primary font-display tracking-widest text-xl opacity-50">
              // SERVICES
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeLeft}
              className="group metallic-gradient p-1 sm:p-px relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="bg-background h-full p-8 md:p-12 flex flex-col relative z-10">
                <div className="mb-8 p-4 bg-secondary inline-block rounded-sm w-fit border border-border">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-3xl font-bold font-display uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">
                  Fiber Laser Cutting
                </h3>
                <p className="text-muted-foreground mb-8 text-lg leading-relaxed flex-grow">
                  Absolute precision on industrial-scale projects. Our heavy-duty fiber laser machines cut exact shapes from a variety of metal sheets with zero distortion and smooth edges.
                </p>
                <ul className="space-y-4 mb-8">
                  {['Mild Steel', 'Stainless Steel', 'Aluminum', 'Galvanized Sheet'].map((material) => (
                    <li key={material} className="flex items-center gap-3 font-medium">
                      <ChevronRight className="w-4 h-4 text-primary" />
                      {material}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeRight}
              className="group metallic-gradient p-1 sm:p-px relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="bg-background h-full p-8 md:p-12 flex flex-col relative z-10">
                <div className="mb-8 p-4 bg-secondary inline-block rounded-sm w-fit border border-border">
                  <Package className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-3xl font-bold font-display uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">
                  Metal Fabrication
                </h3>
                <p className="text-muted-foreground mb-8 text-lg leading-relaxed flex-grow">
                  From blueprint to finished product. We produce custom small metal parts, brackets, enclosures, and specialized structural components for engineering and industrial applications.
                </p>
                <ul className="space-y-4 mb-8">
                  {['Custom Brackets', 'Enclosures', 'Engineering Components', 'Structural Parts'].map((item) => (
                    <li key={item} className="flex items-center gap-3 font-medium">
                      <ChevronRight className="w-4 h-4 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-32 px-4 lg:px-8 border-y border-border/50 bg-card">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight mb-6">The Orbit Standard</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We operate a tight, efficient production floor designed to meet exact engineering tolerances on tight deadlines.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                icon: <Crosshair className="w-8 h-8" />,
                title: "Micron Precision",
                desc: "Computer-controlled fiber lasers that guarantee exact replication of complex CAD designs."
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Fast Turnaround",
                desc: "High-speed cutting machinery and streamlined operations to meet aggressive project deadlines."
              },
              {
                icon: <Package className="w-8 h-8" />,
                title: "Material Range",
                desc: "Expert handling of varied thicknesses in MS, SS, and Aluminum sheets."
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Dhaka Based",
                desc: "Local industrial facility in Mohammadpur providing immediate access for regional businesses."
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                variants={fadeInUp}
                className="bg-background border border-border p-8 hover:border-primary/50 transition-colors group"
              >
                <div className="text-muted-foreground group-hover:text-primary transition-colors mb-6">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold font-display uppercase tracking-wide mb-3 text-foreground">
                  {feature.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. Sample Designs */}
      <section className="py-32 px-4 lg:px-8 bg-noise">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-12"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/50 pb-8 mb-4">
              <div>
                <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-3">Sample Designs</h2>
                <p className="text-muted-foreground text-lg max-w-2xl">
                  A reference of laser-cut pattern styles achievable on metal sheets. These are industry design samples — not our projects.
                </p>
              </div>
              <div className="text-primary font-display tracking-widest text-xl opacity-50 shrink-0">
                // SAMPLES
              </div>
            </div>
            <p className="text-muted-foreground/60 text-sm italic">
                For reference only. Contact us to discuss your custom design requirements.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="border border-border/50 overflow-hidden"
          >
            <img
              src={sampleDesigns}
              alt="Sample laser-cut metal panel designs — for reference only"
              className="w-full h-auto object-contain bg-white"
            />
          </motion.div>

          {/* Photo samples grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4"
          >
            {[
              { src: sample1, alt: "Laser-cut perforated metal fence panels — sample" },
              { src: sample2, alt: "Decorative laser-cut spiral staircase — sample" },
              { src: sample3, alt: "Laser-cut stainless steel stair treads — sample" },
              { src: sample4, alt: "Laser-cut ornamental metal gate panel — sample" },
            ].map((img, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="overflow-hidden border border-border/50 bg-card"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-72 object-cover transition-transform duration-500 hover:scale-105"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="bg-background py-16 px-4 lg:px-8 border-t border-primary/20 relative overflow-hidden">
        {/* Subtle red glow from bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px shadow-[0_0_50px_10px_rgba(192,57,43,0.3)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
          <div className="flex flex-col items-center md:items-start gap-6">
            <img 
              src={orbitLogo} 
              alt="Orbit Steel" 
              className="w-48 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-500"
            />
            <p className="text-muted-foreground text-sm max-w-sm text-center md:text-left">
              Precision fiber laser cutting and structural metal fabrication for industrial and engineering needs.
            </p>
          </div>

          <div className="flex flex-col gap-4 text-center md:text-right">
            <div className="text-2xl font-display tracking-widest font-bold inline-flex items-center gap-3 justify-center md:justify-end">
              <Phone className="w-5 h-5 text-primary" />
              01714-038082
            </div>
            <div className="text-lg font-display tracking-widest inline-flex items-center gap-3 justify-center md:justify-end text-muted-foreground">
              <SiWhatsapp className="w-4 h-4" />
              WhatsApp: 01714-038082
            </div>
            <div className="flex items-start gap-3 mt-4 text-sm text-muted-foreground max-w-[250px]">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>Block-B, Plot 5 Road 4, Adabor, Mohammadpur, Dhaka-1207, Bangladesh</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground/50 font-display tracking-widest uppercase">
          <p>&copy; {new Date().getFullYear()} Orbit Steel. All Rights Reserved.</p>
          <p>Industrial Precision</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
