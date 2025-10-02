import { Sparkles, Leaf, Gem } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Artesanía con alma",
    description: "Cada pieza es trabajada con dedicación y pasión, respetando las técnicas tradicionales de carpintería.",
  },
  {
    icon: Leaf,
    title: "Diseño exclusivo y sostenible",
    description: "Restauramos y creamos muebles únicos, dándole una segunda vida a maderas nobles con conciencia ecológica.",
  },
  {
    icon: Gem,
    title: "Piezas únicas para tu espacio",
    description: "Muebles pensados para hogares y negocios que buscan diferenciarse con estilo y personalidad propia.",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="text-center group hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 group-hover:bg-secondary/20 transition-colors">
                <feature.icon className="w-8 h-8 text-primary group-hover:text-secondary transition-colors" />
              </div>
              <h3 className="font-montserrat text-xl font-semibold mb-4 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
