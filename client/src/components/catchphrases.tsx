import { motion } from "framer-motion";
import { SectionHeading } from "./ui/section-heading";
import { Quote } from "lucide-react";

const CATCHPHRASES = [
  { phrase: "Vasadya", marathi: "वसदया", meaning: "A legendary catchphrase" },
  { phrase: "Chya asla jam bhari bol", marathi: "च्या असला जाम भरी बोल", meaning: "Heavy words with impact" },
  { phrase: "Marathi Theatre Legend", marathi: "मराठी थिएटर किंवदंती", meaning: "35+ years of excellence" },
];

export function Catchphrases() {
  return (
    <section className="py-24 bg-gradient-to-b from-black/40 to-background relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute inset-0 opacity-5">
        <Quote className="absolute top-20 left-10 w-40 h-40 text-gold rotate-12" />
        <Quote className="absolute bottom-20 right-10 w-40 h-40 text-gold -rotate-12" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <SectionHeading 
          title="Iconic Lines" 
          subtitle="Famous Catchphrases" 
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {CATCHPHRASES.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="bg-gradient-to-br from-gold/10 to-primary/10 border border-gold/30 rounded-lg p-8 h-full flex flex-col justify-center items-center text-center hover:border-gold/60 transition-all duration-300 hover-elevate">
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-gold/60 mb-4 group-hover:text-gold transition-colors" />
                
                {/* Main catchphrase */}
                <p className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
                  {item.phrase}
                </p>

                {/* Marathi text */}
                <p className="text-lg text-gold font-semibold mb-4">
                  {item.marathi}
                </p>

                {/* Meaning/description */}
                <p className="text-sm text-muted-foreground">
                  {item.meaning}
                </p>

                {/* Decorative line */}
                <div className="w-12 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mt-6 group-hover:w-16 transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional context */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground max-w-2xl mx-auto">
            These iconic phrases have become synonymous with the theatrical legacy and memorable performances that have defined a career spanning over three decades in Marathi, Hindi, and Gujarati cinema and theatre.
          </p>
        </div>
      </div>
    </section>
  );
}
