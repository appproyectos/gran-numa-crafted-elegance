import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import furniture1 from "@/assets/furniture-1.jpg";
import furniture2 from "@/assets/furniture-2.jpg";
import furniture3 from "@/assets/furniture-3.jpg";
import furniture4 from "@/assets/furniture-4.jpg";
import furniture5 from "@/assets/furniture-5.jpg";
import furniture6 from "@/assets/furniture-6.jpg";

const products = [
  {
    image: furniture1,
    title: "Cómoda Vintage Restaurada",
    description: "Cómoda restaurada con tiradores de cobre",
  },
  {
    image: furniture2,
    title: "Mesa de Comedor Artesanal",
    description: "Mesa de madera maciza con diseño único",
  },
  {
    image: furniture3,
    title: "Vitrina de Cristal",
    description: "Vitrina vintage con marco de madera noble",
  },
  {
    image: furniture4,
    title: "Mesa de Centro Exclusiva",
    description: "Pieza única con detalles en cobre",
  },
  {
    image: furniture5,
    title: "Estantería Minimalista",
    description: "Librería moderna con acabado natural",
  },
  {
    image: furniture6,
    title: "Aparador Elegante",
    description: "Mueble auxiliar con personalidad propia",
  },
];

const Catalog = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Colección destacada
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Descubre algunas de nuestras piezas más especiales. Cada mueble es único y puede personalizarse según tus necesidades.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product, index) => (
            <Card 
              key={index} 
              className="overflow-hidden group hover:shadow-2xl transition-all duration-300 border-0"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden bg-muted aspect-square">
                  <img 
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-montserrat text-xl font-semibold mb-2 text-foreground">
                    {product.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {product.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg" 
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-montserrat"
          >
            Ver colección completa
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Catalog;
