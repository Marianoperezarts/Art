export function Footer() {
  return (
    <footer
      id="contact"
      className="relative px-6 md:px-10 py-20 md:py-24 bg-accent-yellow text-background overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] mb-6 block">
          §03 — Start a conversation
        </span>
        <a
          href="mailto:hello@marianoperezarts.com"
          className="group block leading-[0.9] font-extrabold tracking-tighter break-all"
        >
          <span className="text-[clamp(2.5rem,9vw,8rem)] block group-hover:text-accent-red transition-colors duration-500">
            hello@marianoperezarts.com
          </span>
        </a>

        <div className="mt-16 md:mt-24 pt-8 border-t border-background/20 grid grid-cols-1 md:grid-cols-3 gap-8 items-end text-[10px] font-bold uppercase tracking-[0.2em]">
          <span>© 2026 Mariano Perez Studio</span>
          <div className="flex flex-wrap gap-x-8 gap-y-3 md:justify-center">
            <a href="https://www.marianoperezarts.com/" className="hover:underline">Archive</a>
            <a href="#" className="hover:underline">Instagram</a>
            <a href="#" className="hover:underline">Read.cv</a>
            <a href="#" className="hover:underline">Awwwards</a>
          </div>
          <span className="md:text-right">Designed & built in 2026</span>
        </div>
      </div>
    </footer>
  );
}
