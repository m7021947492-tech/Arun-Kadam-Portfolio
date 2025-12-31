import { Navbar } from "@/components/navbar";
import { motion } from "framer-motion";
import { Heart, Users, BookOpen, Stethoscope } from "lucide-react";

export default function VaishaliFoundation() {
  const initiatives = [
    {
      icon: Heart,
      title: "Community Care",
      description: "Supporting local communities through various welfare programs and initiatives"
    },
    {
      icon: Users,
      title: "Social Programs",
      description: "Organizing social awareness and development programs for underprivileged sections"
    },
    {
      icon: BookOpen,
      title: "Education",
      description: "Providing educational support and scholarships to deserving students"
    },
    {
      icon: Stethoscope,
      title: "Health Initiatives",
      description: "Running health awareness camps and medical assistance programs"
    }
  ];

  const galleryImages = [
    { id: 1, title: "Awaiting Photos", category: "event" },
    { id: 2, title: "Awaiting Photos", category: "event" },
    { id: 3, title: "Awaiting Photos", category: "event" },
    { id: 4, title: "Awaiting Photos", category: "event" },
    { id: 5, title: "Awaiting Photos", category: "event" },
    { id: 6, title: "Awaiting Photos", category: "event" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4"
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6 tracking-tight">
            VAISHALI
            <span className="text-primary block">FOUNDATION</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            Dedicated to social welfare and community development through meaningful initiatives and compassionate action
          </p>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-foreground mb-6">About Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Vaishali Foundation is committed to making a positive difference in society through various social welfare programs. 
              We believe in the power of compassion, education, and community support to create lasting change in people's lives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Initiatives Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-display font-bold text-foreground mb-16 text-center"
          >
            Our Initiatives
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {initiatives.map((initiative, index) => {
              const Icon = initiative.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-card border border-white/10 rounded-lg p-6 text-center hover:border-primary/50 transition-all duration-300"
                >
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-display font-semibold text-foreground mb-3">
                    {initiative.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {initiative.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-display font-bold text-foreground mb-16 text-center"
          >
            Gallery
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-lg aspect-square bg-secondary/50 border border-white/10 hover:border-primary/50 transition-all duration-300 flex items-center justify-center"
              >
                <div className="text-center">
                  <p className="text-primary font-display text-lg font-semibold">
                    {image.title}
                  </p>
                  <p className="text-muted-foreground text-sm mt-2 capitalize">
                    {image.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground text-lg">
              Photos coming soon
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold text-foreground mb-6">Get Involved</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We welcome support from individuals and organizations who share our vision of making a positive impact. 
              Contact us to learn how you can contribute to our mission.
            </p>
            <button className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition-all hover:scale-105">
              Contact Us
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-4 bg-secondary/30">
        <div className="container mx-auto text-center text-muted-foreground text-sm">
          <p>Vaishali Foundation - Dedicated to Social Welfare and Community Development</p>
        </div>
      </footer>
    </div>
  );
}
