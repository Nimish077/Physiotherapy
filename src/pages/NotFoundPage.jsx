import { ArrowLeft, Home } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <PageTransition>
      <section className="flex min-h-[65vh] items-center justify-center bg-surface-canvas px-6 py-20 text-center">
        <div className="max-w-md">
          <p className="font-display text-7xl font-extrabold text-brand-teal/25">
            404
          </p>
          <h1 className="mt-2 text-3xl font-bold text-brand-navy">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            The page you are looking for might have moved or does not exist.
            Let’s get you back to PhysioCare safely.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="teal" to="/">
              <Home className="h-4 w-4" />
              Back to Homepage
            </Button>
            <Button variant="outline" to="/contact">
              <ArrowLeft className="h-4 w-4" />
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
