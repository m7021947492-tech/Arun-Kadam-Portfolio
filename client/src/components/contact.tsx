import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema, type InquiryInput } from "@shared/routes";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { SectionHeading } from "./ui/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
  const { mutate: createInquiry, isPending } = useCreateInquiry();
  
  const form = useForm<InquiryInput>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: InquiryInput) => {
    createInquiry(data, {
      onSuccess: () => {
        form.reset();
      },
    });
  };

  return (
    <section id="contact" className="py-24 bg-secondary/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-20" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <SectionHeading title="संपर्कात रहा" subtitle="संपर्क" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-display font-bold mb-6">चला सहयोग करूया</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              चित्रपट, टेलिव्हिजन, नाटक निर्मिती आणि ब्रँड एंडोर्समेंटसाठी उपलब्ध. कृपया विचारणा आणि बुकिंगसाठी संपर्क करा.
            </p>

            <div className="space-y-6 mt-8">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">फोन</p>
                  <a href="tel:+919820929585" className="text-lg font-semibold hover:text-primary transition-colors">
                    +91 98209 29585
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">ईमेल</p>
                  <a href="mailto:arun.kadam46@gmail.com" className="text-lg font-semibold hover:text-primary transition-colors">
                    arun.kadam46@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">स्थान</p>
                  <p className="text-lg font-semibold">मुंबई, महाराष्ट्र, भारत</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card p-8 rounded-2xl border border-border shadow-xl shadow-black/20"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>नाव</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="आपले नाव" 
                          {...field} 
                          className="bg-secondary/50 border-white/10 focus:border-primary/50" 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ईमेल</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="आपली ईमेल" 
                          type="email" 
                          {...field} 
                          className="bg-secondary/50 border-white/10 focus:border-primary/50" 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>संदेश</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="आपण कसे सहयोग करू शकतो?" 
                          className="min-h-[120px] bg-secondary/50 border-white/10 focus:border-primary/50" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  disabled={isPending}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-6 text-lg"
                >
                  {isPending ? (
                    "पाठवत आहे..."
                  ) : (
                    <span className="flex items-center gap-2">
                      संदेश पाठवा <Send className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
