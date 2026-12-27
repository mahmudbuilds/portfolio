import { plainBio } from "../../data/conceptsData";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 bg-gradient-to-b from-void/95 via-void/75 to-transparent pb-8">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 pt-4 sm:px-10">
        <a href="/" className="text-[15px] font-medium text-dust transition-colors hover:text-bone">
          ← Back to Earth
        </a>
        <nav aria-label="Sections" className="flex items-center gap-4 text-[15px] font-medium sm:gap-7">
          <a href="#rumi" className="hidden py-2 transition-colors hover:text-white sm:block">
            Work
          </a>
          <a href="#about" className="py-2 transition-colors hover:text-white">
            About
          </a>
          <a href="#contact" className="py-2 transition-colors hover:text-white">
            Contact
          </a>
          <a
            href={plainBio.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 transition-colors hover:text-white"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
