import { ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#141110] text-[#faf3e4] border-t border-[#faf3e4]/10 pt-10 pb-[max(2.25rem,env(safe-area-inset-bottom))] md:pt-11 md:pb-9">
      <div className="container flex flex-col items-center text-center">
        <p className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-[#faf3e4]">
          Thank you for watching to the end.
        </p>

        <p className="mt-2 text-sm text-[#faf3e4]/60 font-body">
          Let&apos;s make something great together.
        </p>

        <div className="w-full max-w-4xl mt-6 pt-5 border-t border-[#faf3e4]/10 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-[#faf3e4]/50">
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-block font-yellowtail text-2xl sm:text-[26px] text-[#ef4a23] leading-none -rotate-[6deg] hover:scale-105 transition-transform cursor-pointer"
          >
            Portfolio<span className="text-[#faf3e4]">.</span>
          </button>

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
