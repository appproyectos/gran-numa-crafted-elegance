import { Button } from "@/components/ui/button";
import projectCafe from "@/assets/project-cafe.jpg";
import projectRestaurant from "@/assets/project-restaurant.jpg";

const Projects = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Proyectos para negocios
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Diseñamos y fabricamos tu negocio a medida: mesas, sillas, barras y decoración exclusiva que refleja la identidad de tu marca.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          <div className="relative rounded-lg overflow-hidden shadow-xl group">
            <img 
              src={projectCafe} 
              alt="Proyecto de mobiliario personalizado para cafetería en Málaga"
              className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
              <div className="p-6 text-white">
                <h3 className="font-montserrat text-2xl font-semibold mb-2">Cafetería Moderna</h3>
                <p className="text-white/90">Mobiliario completo con diseño minimalista</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-lg overflow-hidden shadow-xl group">
            <img 
              src={projectRestaurant} 
              alt="Proyecto de barra y mobiliario para restaurante en Málaga"
              className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
              <div className="p-6 text-white">
                <h3 className="font-montserrat text-2xl font-semibold mb-2">Restaurante Elegante</h3>
                <p className="text-white/90">Barra personalizada y mesas exclusivas</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-montserrat"
          >
            Solicita tu proyecto
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
