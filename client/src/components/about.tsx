import { SectionHeading } from "./ui/section-heading";
import { User, Calendar, MapPin, Award, Clapperboard, Ruler } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

export function About() {
  const stats = [
    { label: "Experience", value: "35+ Years", icon: <Calendar className="w-5 h-5 text-primary" /> },
    { label: "Location", value: "Mumbai, India", icon: <MapPin className="w-5 h-5 text-primary" /> },
    { label: "Height", value: "4' 9\"", icon: <Ruler className="w-5 h-5 text-primary" /> },
    { label: "Date of Birth", value: "02 Nov 1965", icon: <User className="w-5 h-5 text-primary" /> },
  ];

  return (
    <section id="about" className="py-24 bg-secondary/20 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading title="About Me" subtitle="The Journey" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Biography */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              With a career spanning over three and a half decades, I have dedicated my life to the performing arts. 
              My journey began in theatre, where I honed the craft of connecting with live audiences, mastering timing, 
              expression, and emotional depth.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Today, I am privileged to have worked across multiple mediums including Marathi and Hindi cinema, 
              popular television serials, web series, and advertisements. My work is defined by versatility—from 
              rib-tickling comedy to intense dramatic roles that resonate with the heart.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-card/50 p-4 rounded-xl border border-border/50">
                <Clapperboard className="w-8 h-8 text-primary mb-2" />
                <h3 className="text-xl font-bold text-foreground">50+</h3>
                <p className="text-sm text-muted-foreground">Films & Serials</p>
              </div>
              <div className="bg-card/50 p-4 rounded-xl border border-border/50">
                <Award className="w-8 h-8 text-primary mb-2" />
                <h3 className="text-xl font-bold text-foreground">10+</h3>
                <p className="text-sm text-muted-foreground">Major Awards</p>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-6 bg-card border-border hover:border-primary/50 transition-colors duration-300">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      {stat.icon}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                      <p className="text-lg font-bold text-foreground font-display">{stat.value}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
            
            {/* Image Placeholder - Descriptive comment for Unsplash */}
            {/* cinematic stage spotlight microphone dramatic lighting */}
            <div className="col-span-1 sm:col-span-2 mt-4 relative rounded-xl overflow-hidden aspect-video group">
              <img 
                src="https://pixabay.com/get/g9bd611ebdd62d6a6f79cb388cdf2ed7f9e147a2fdb3c816c8a4237b685efecfa8bc31184b79af7187e39804191da5720c0027a0ad2e0d02fd3b88ddc5db1ece0_1280.jpg" 
                alt="Stage Performance Atmosphere"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <p className="text-white font-medium italic">"The stage is not just a place, it's a world."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
