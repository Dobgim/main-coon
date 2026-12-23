import BrandMark from './BrandMark';

/** Route-transition fallback shown while a page chunk loads: the crowned mark, breathing. */
export default function PageLoader() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5" role="status" aria-label="Loading">
      <div className="relative">
        <span className="absolute inset-0 animate-ping rounded-2xl bg-gold-300/40 motion-reduce:animate-none" aria-hidden="true" />
        <BrandMark className="relative h-14 w-14 drop-shadow-md" />
      </div>
      <div className="h-1 w-28 overflow-hidden rounded-full bg-forest-100">
        <div className="h-full w-1/2 loader-bar rounded-full bg-gradient-to-r from-gold-500 to-forest-500" />
      </div>
    </div>
  );
}
