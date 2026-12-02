import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-32 px-6 text-center">
      <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-savannah-50 border border-savannah-200 text-savannah-700">
        <Compass className="h-6 w-6" strokeWidth={1.5} />
      </span>
      <p className="text-xs uppercase tracking-[0.24em] text-earth-600 mb-3">Page not found</p>
      <h1 className="font-serif text-3xl sm:text-4xl text-savannah-900 mb-4">
        This trail doesn't lead anywhere
      </h1>
      <p className="text-sm text-charcoal-600 max-w-md mb-8">
        The page you're looking for doesn't exist or has moved. The migration, however, is still
        exactly where you'd expect it.
      </p>
      <Link
        to="/"
        className="rounded-full bg-savannah-800 px-6 py-2.5 text-sm font-semibold text-sand-50 hover:bg-savannah-700 transition-colors"
      >
        Return home
      </Link>
    </div>
  );
}
