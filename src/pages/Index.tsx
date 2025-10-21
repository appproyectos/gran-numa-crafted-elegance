import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import About from "@/components/About";
import Catalog from "@/components/Catalog";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Catalog />
      <Projects />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  );
};

export default Index;
