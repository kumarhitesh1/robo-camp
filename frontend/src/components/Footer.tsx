function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink py-8 text-paper/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm sm:flex-row lg:px-8">
        <p>© {new Date().getFullYear()} Kidrove. All rights reserved.</p>
        <p className="font-mono text-xs tracking-wide">AI & ROBOTICS SUMMER WORKSHOP</p>
      </div>
    </footer>
  );
}

export default Footer;