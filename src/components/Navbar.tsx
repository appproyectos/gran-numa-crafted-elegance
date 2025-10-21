import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-bold">
            Gran Numa
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/seo-optimizer">
              <Button variant="outline" size="sm" className="gap-2">
                <Search className="w-4 h-4" />
                SEO Optimizer
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
