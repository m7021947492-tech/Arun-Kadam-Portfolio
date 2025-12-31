import { Navbar } from "@/components/navbar";
import { motion } from "framer-motion";
import { Mail, Phone, Globe, Instagram, Facebook, Linkedin, Youtube } from "lucide-react";
import img1 from "@assets/20251108_101046_1766896410120.jpg";
import img2 from "@assets/20251125_200920_1766896410122.jpg";
import img3 from "@assets/20251219_040102_1766896410123.jpg";
import img4 from "@assets/IMG-20250810-WA0002_1766896410124.jpg";
import img5 from "@assets/IMG-20250810-WA0075_1766896410125.jpg";
import img6 from "@assets/IMG-20250903-WA0079_1766896410126.jpg";
import img7 from "@assets/IMG-20251101-WA0075_1766896410127.jpg";
import img8 from "@assets/Screenshot_20251101_115853_Gallery_1766896410128.jpg";
import img9 from "@assets/Screenshot_20251101_120616_Gallery_1766896410129.jpg";
import img10 from "@assets/Screenshot_20251211_201235_Gallery_1766896410130.jpg";

const galleryImages = [
  { id: 1, title: "Outdoor Portrait", category: "portrait", image: img1 },
  { id: 2, title: "Traditional Look", category: "portrait", image: img2 },
  { id: 3, title: "Festive Moment", category: "portrait", image: img3 },
  { id: 4, title: "Golden Attire", category: "portrait", image: img4 },
  { id: 5, title: "Cultural Dress", category: "theatre", image: img5 },
  { id: 6, title: "Energetic Expression", category: "comedy", image: img6 },
  { id: 7, title: "Elegant Portrait", category: "portrait", image: img7 },
  { id: 8, title: "Professional Look", category: "portrait", image: img8 },
  { id: 9, title: "Candid Moment", category: "portrait", image: img9 },
  { id: 10, title: "Studio Portrait", category: "portrait", image: img10 },
];

const socialLinks = [
  {
    name: "Email",
    icon: <Mail className="w-6 h-6" />,
    link: "mailto:arun.kadam46@gmail.com",
    color: "hover:text-red-500",
  },
  {
    name: "Phone",
    icon: <Phone className="w-6 h-6" />,
    link: "tel:+919820929585",
    color: "hover:text-blue-500",
  },
  {
    name: "Website",
    icon: <Globe className="w-6 h-6" />,
    link: "https://www.arunkadam.com",
    color: "hover:text-green-500",
    target: "_blank",
  },
  {
    name: "Instagram",
    icon: <Instagram className="w-6 h-6" />,
    link: "https://instagram.com/ladka.dadus",
    color: "hover:text-pink-500",
    target: "_blank",
  },
  {
    name: "Facebook",
    icon: <Facebook className="w-6 h-6" />,
    link: "https://facebook.com",
    color: "hover:text-blue-600",
    target: "_blank",
  },
  {
    name: "LinkedIn",
    icon: <Linkedin className="w-6 h-6" />,
    link: "https://linkedin.com",
    color: "hover:text-blue-400",
    target: "_blank",
  },
  {
    name: "YouTube",
    icon: <Youtube className="w-6 h-6" />,
    link: "https://youtube.com",
    color: "hover:text-red-600",
    target: "_blank",
  },
];

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary selection:text-primary-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 md:px-6 min-h-[60vh] flex items-center justify-center">
        <div className="container mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6 text-foreground"
          >
            Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            A visual journey through my theatrical performances, film roles, and artistic moments
          </motion.p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-4 md:px-6 bg-black/40">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-lg aspect-square bg-secondary/50 border border-white/10 hover:border-gold/50 transition-all duration-300"
              >
                {/* Image */}
                <img
                  src={image.image}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-foreground font-semibold text-lg">{image.title}</p>
                    <p className="text-muted-foreground text-sm mt-2 capitalize">{image.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Connect With Me</h2>
            <p className="text-xl text-muted-foreground">
              Follow my journey and get in touch through my social channels
            </p>
          </motion.div>

          {/* Social Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.link}
                target={social.target || "_self"}
                rel={social.target === "_blank" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className={`flex flex-col items-center gap-3 p-6 rounded-lg border border-white/10 hover:border-gold/50 bg-black/40 transition-all duration-300 group ${social.color}`}
              >
                <div className="text-gold group-hover:scale-110 transition-transform duration-300">
                  {social.icon}
                </div>
                <p className="text-sm font-semibold text-foreground group-hover:text-gold transition-colors">
                  {social.name}
                </p>
              </motion.a>
            ))}
          </div>

          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16 p-8 rounded-lg border border-gold/30 bg-black/60 text-center"
          >
            <h3 className="text-2xl font-display font-bold mb-4 text-gold">Direct Contact</h3>
            <p className="text-lg text-foreground mb-2">
              Email:{" "}
              <a href="mailto:arun.kadam46@gmail.com" className="text-gold hover:underline">
                arun.kadam46@gmail.com
              </a>
            </p>
            <p className="text-lg text-foreground mb-2">
              Phone:{" "}
              <a href="tel:+919820929585" className="text-gold hover:underline">
                +91 98209 29585
              </a>
            </p>
            <p className="text-lg text-foreground">
              Website:{" "}
              <a href="https://www.arunkadam.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
                www.arunkadam.com
              </a>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-black border-t border-white/10 text-center">
        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} Arun Ananda Kadam. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
