import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "María González",
    text: "Beatriz restauró una cómoda antigua de mi abuela y quedó espectacular. Es una artista con la madera, sin duda volveré a confiar en ella.",
    rating: 5,
  },
  {
    name: "Carlos Ruiz",
    text: "Nos diseñó todo el mobiliario de nuestro restaurante. El resultado es increíble, nuestros clientes siempre preguntan de dónde son los muebles.",
    rating: 5,
  },
  {
    name: "Ana Martínez",
    text: "Compré una mesa de comedor hecha a medida. La calidad es excepcional y el trato personalizado hace que merezca la pena cada euro invertido.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            La satisfacción de nuestros clientes es nuestra mejor carta de presentación.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <p className="font-montserrat font-semibold text-foreground">
                  {testimonial.name}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
