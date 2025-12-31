import { useState } from "react";
import { useProjects } from "@/hooks/use-projects";
import { SectionHeading } from "./ui/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion, AnimatePresence } from "framer-motion";
import { Film, Tv, Theater, Star, Video, Award } from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "सर्व काम", icon: <Star className="w-4 h-4" /> },
  { id: "marathi_film", label: "मराठी चित्रपट", icon: <Film className="w-4 h-4" /> },
  { id: "hindi_film", label: "हिंदी चित्रपट", icon: <Film className="w-4 h-4" /> },
  { id: "marathi_serial", label: "मराठी टीव्ही", icon: <Tv className="w-4 h-4" /> },
  { id: "hindi_serial", label: "हिंदी टीव्ही", icon: <Tv className="w-4 h-4" /> },
  { id: "theatre", label: "नाटक", icon: <Theater className="w-4 h-4" /> },
  { id: "award", label: "पुरस्कार", icon: <Award className="w-4 h-4" /> },
];

export function Portfolio() {
  const { data: projects, isLoading } = useProjects();
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects = projects?.filter((p) => 
    activeTab === "all" ? true : p.category === activeTab
  ) || [];

  return (
    <section id="work" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading title="निवडलेले काम" subtitle="पोर्टफोलिओ" />

        {/* Categories Scroller */}
        <div className="flex justify-center mb-12 overflow-x-auto pb-4 scrollbar-hide">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full max-w-4xl">
            <TabsList className="bg-secondary/50 p-1 h-auto flex-wrap justify-center gap-2">
              {CATEGORIES.map((cat) => (
                <TabsTrigger
                  key={cat.id}
                  value={cat.id}
                  className="px-4 py-2 rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex items-center gap-2 transition-all"
                >
                  {cat.icon}
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            // Loading Skeletons
            Array(6).fill(0).map((_, i) => (
              <div key={i} className="h-64 rounded-xl bg-secondary/50 animate-pulse border border-white/5" />
            ))
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full bg-card hover:bg-card/80 border-border hover:border-primary/50 transition-all duration-300 group overflow-hidden">
                    <CardHeader className="relative pb-2">
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="outline" className="text-xs uppercase tracking-wider text-muted-foreground group-hover:text-primary group-hover:border-primary transition-colors">
                          {project.category.replace('_', ' ')}
                        </Badge>
                        {project.year && (
                          <span className="text-xs font-mono text-muted-foreground">{project.year}</span>
                        )}
                      </div>
                      <CardTitle className="font-display text-xl md:text-2xl text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </CardTitle>
                    </CardHeader>
                    {project.details && (
                      <CardContent>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {project.details}
                        </p>
                      </CardContent>
                    )}
                    
                    {/* Decorative shimmer effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          )}

          {!isLoading && filteredProjects.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              या श्रेणीमध्ये कोणते प्रकल्प सापडले नाहीत.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
