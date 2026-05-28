export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        {/* Subtle top border glow */}
        <div className="border-t pt-8 mb-4" style={{ borderColor: 'var(--border-accent)' }} aria-hidden="true"></div>
        <p className="text-sm mb-2">
          &copy; {currentYear} Shubham Mehrotra. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
