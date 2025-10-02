import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Por favor, completa todos los campos.",
        variant: "destructive",
      });
      return;
    }

    // Here you would typically send the form data to your backend
    toast({
      title: "¡Mensaje enviado!",
      description: "Te responderemos lo antes posible.",
    });

    // Reset form
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            ¿Quieres un mueble único o un proyecto a medida?
          </h2>
          <p className="text-primary-foreground/90 text-lg mb-12">
            Cuéntanos tu idea y la haremos realidad. Sin compromiso.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <div>
              <Input
                type="text"
                placeholder="Tu nombre"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-white text-foreground border-0 h-12"
              />
            </div>
            <div>
              <Input
                type="email"
                placeholder="Tu email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-white text-foreground border-0 h-12"
              />
            </div>
            <div>
              <Textarea
                placeholder="Cuéntanos sobre tu proyecto o el mueble que necesitas"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-white text-foreground border-0 min-h-32"
                rows={5}
              />
            </div>
            <Button 
              type="submit" 
              size="lg" 
              className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-montserrat font-semibold h-12"
            >
              Enviar mensaje
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
