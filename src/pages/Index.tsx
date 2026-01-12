import Hero from "@/components/Hero";
import ProductShowcase from "@/components/ProductShowcase";
import Specifications from "@/components/Specifications";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <ProductShowcase />
      <Specifications />
      <ContactForm />
      <Footer />
    </main>
  );
};

export default Index;
