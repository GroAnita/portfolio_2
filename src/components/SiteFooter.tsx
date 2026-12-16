export default function SiteFooter() {
  return (
    <footer className="mt-auto px-5 sm:px-7">
      <div className="flex justify-between gap-5 border-t border-border py-6 text-sm sm:text-base">
        <p>© 2026 Gro Anita Bråthen</p>
        <a href="#top" className="transition-colors hover:text-link">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
