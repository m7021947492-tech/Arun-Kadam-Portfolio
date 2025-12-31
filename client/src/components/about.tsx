import { SectionHeading } from "./ui/section-heading";
import { User, Calendar, MapPin, Award, Clapperboard, Ruler } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import actorImagePath from "@assets/Main_Page_1766896028917.jpg";

export function About() {
  const stats = [
    { label: "अनुभव", value: "३५+ वर्ष", icon: <Calendar className="w-5 h-5 text-primary" /> },
    { label: "स्थान", value: "मुंबई, भारत", icon: <MapPin className="w-5 h-5 text-primary" /> },
    { label: "उंची", value: "4' 9\"", icon: <Ruler className="w-5 h-5 text-primary" /> },
    { label: "जन्म तारीख", value: "०२ नोव्हेंबर १९६५", icon: <User className="w-5 h-5 text-primary" /> },
  ];

  return (
    <section id="about" className="py-24 bg-secondary/20 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading title="माझ्यासाठी" subtitle="माझी यात्रा" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Biography */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              साडेतीन दशकांच्या करिअरसह, मी माझे जीवन परफॉर्मिंग आर्ट्सला समर्पित केले आहे। माझी यात्रा नाट्य क्षेत्रात सुरू झाली, जिथे मी लाइव्ह श्रोत्यांशी जुळवून घेण्याची कला, वेळेचे नियंत्रण, अभिव्यक्ती आणि भावनिक गहनता आत्मसात केली.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              आज, मला मराठी आणि हिंदी सिनेमा, लोकप्रिय टेलिव्हिजन मालिका, वेब मालिका आणि जाहिरातींसह विविध माध्यमांमध्ये काम करण्याचा सुयोग मिळाला आहे. माझे काम बहुमुखीपणे सांगितले जाते - हास्य भूमिकांपासून तीव्र नाटकीय भूमिकांपर्यंत जी हृदयास स्पर्श करतात.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-card/50 p-4 rounded-xl border border-border/50">
                <Clapperboard className="w-8 h-8 text-primary mb-2" />
                <h3 className="text-xl font-bold text-foreground">५०+</h3>
                <p className="text-sm text-muted-foreground">चित्रपट व मालिका</p>
              </div>
              <div className="bg-card/50 p-4 rounded-xl border border-border/50">
                <Award className="w-8 h-8 text-primary mb-2" />
                <h3 className="text-xl font-bold text-foreground">१०+</h3>
                <p className="text-sm text-muted-foreground">प्रमुख पुरस्कार</p>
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
            
            {/* Actor Image with Quote */}
            <div className="col-span-1 sm:col-span-2 mt-4 relative rounded-xl overflow-hidden min-h-[400px] group">
              <img 
                src={actorImagePath}
                alt="Arun Ananda Kadam"
                className="w-full h-full object-contain bg-black transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <p className="text-white font-medium italic">"मंच केवळ एक जागा नाही, ती एक जग आहे."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
