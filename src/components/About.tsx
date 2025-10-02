import { Button } from "@/components/ui/button";
import beatrizImage from "@/assets/beatriz-portrait.jpg";

const About = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="order-2 md:order-1">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img 
                src={beatrizImage} 
                alt="Beatriz Bernal, artesana y diseñadora de muebles en Gran Numa"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-foreground">
              La artesanía detrás de cada mueble
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Soy Beatriz Bernal, y desde Gran Numa trabajo cada día en mi taller de Málaga 
                transformando madera en piezas únicas llenas de historia y personalidad.
              </p>
              <p>
                Mi pasión por el diseño y la restauración me ha llevado a crear muebles que 
                no solo decoran espacios, sino que cuentan historias. Cada proyecto es único, 
                pensado y trabajado artesanalmente con maderas nobles y técnicas tradicionales.
              </p>
              <p>
                Creo en la sostenibilidad, en dar una segunda vida a muebles antiguos y en 
                fabricar nuevas piezas con alma, diseñadas para durar generaciones.
              </p>
            </div>
            <Button 
              size="lg" 
              className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground font-montserrat"
            >
              Ver más sobre mí
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
