export function SkipLink({ label }: { label: string }) {
  return (
    <a href="#content" className="btn btn-primary absolute -top-20 left-4 z-50 focus:top-3">
      {label}
    </a>
  );
}
