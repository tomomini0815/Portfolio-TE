import { ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#141110] text-[#faf3e4] border-t border-[#faf3e4]/10 py-14 md:py-16">
      <div className="container flex flex-col items-center text-center gap-4">
        <p className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-[#faf3e4]">
          Thank you for watching to the end.
        </p>

        <p className="text-sm text-[#faf3e4]/60 font-body">
          Let&apos;s make something great together.
        </p>

        <div className="w-full max-w-4xl mt-8 pt-6 border-t border-[#faf3e4]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#faf3e4]/50">
          <span className="font-display font-bold text-sm tracking-tight text-[#faf3e4]/85">
            Portfolio<span className="text-[#ef4a23]">.</span>
          </span>

          <span className="font-body tracking-wider">
            © {new Date().getFullYear()} All rights reserved.
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#faf3e4]/65 hover:text-[#faf3e4] transition-colors font-mono uppercase tracking-widest cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
