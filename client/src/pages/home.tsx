import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Portfolio } from "@/components/portfolio";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="py-8 bg-black border-t border-white/10 text-center">
        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} अरुण आनंद कदम. सर्व अधिकार सुरक्षित.
        </p>
      </footer>
    </div>
  );
}
