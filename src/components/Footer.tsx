export default function Footer() {
  return (
    <footer className="py-8 text-center border-t border-white/10">
      <p className="text-gray-500 text-sm">
        © {new Date().getFullYear()} Pradosh Ranjan Panda. Built with Next.js & Tailwind CSS.
      </p>
    </footer>
  );
}
