import { AlertCircle, Loader2, Inbox } from 'lucide-react';

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-savannah-700" role="status">
      <Loader2 className="h-5 w-5 animate-spin" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

export function ErrorState({ message, retry }: { message: string; retry?: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center px-4" role="alert">
      <AlertCircle className="h-8 w-8 text-earth-600" />
      <p className="text-sm text-charcoal-700 max-w-md">{message}</p>
      {retry && (
        <button
          onClick={retry}
          className="mt-1 rounded-full border border-savannah-600 px-4 py-1.5 text-sm font-medium text-savannah-700 hover:bg-savannah-50 transition-colors"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 py-16 text-center px-4">
      <Inbox className="h-8 w-8 text-savannah-400" />
      <p className="font-serif text-lg text-savannah-800">{title}</p>
      <p className="text-sm text-charcoal-600 max-w-md">{description}</p>
    </div>
  );
}
