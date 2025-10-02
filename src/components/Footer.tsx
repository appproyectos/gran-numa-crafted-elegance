import { Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div>
            <h3 className="font-playfair text-2xl font-bold mb-4">Gran Numa</h3>
            <p className="text-background/80 leading-relaxed">
              Muebles únicos con alma. Diseño, restauración y fabricación artesanal en Málaga.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-montserrat font-semibold mb-4">Navegación</h4>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-background/80 hover:text-background transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#tienda" className="text-background/80 hover:text-background transition-colors">
                  Tienda
                </a>
              </li>
              <li>
                <a href="#sobre-mi" className="text-background/80 hover:text-background transition-colors">
                  Sobre mí
                </a>
              </li>
              <li>
                <a href="#proyectos" className="text-background/80 hover:text-background transition-colors">
                  Proyectos
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-background/80 hover:text-background transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contact and Social */}
          <div>
            <h4 className="font-montserrat font-semibold mb-4">Síguenos</h4>
            <a 
              href="https://instagram.com/gran_numa" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-background/80 hover:text-background transition-colors"
            >
              <Instagram className="w-5 h-5" />
              @gran_numa
            </a>
            <div className="mt-6">
              <p className="text-background/80">
                Málaga, España
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-background/60">
          <p>&copy; {new Date().getFullYear()} Gran Numa. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
