import Navbar from '@/components/Navbar';
import { SEOOptimizer } from '@/components/seo/SEOOptimizer';

const SEOOptimizerPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar />
      <div className="pt-16">
        <SEOOptimizer />
      </div>
    </div>
  );
};

export default SEOOptimizerPage;
