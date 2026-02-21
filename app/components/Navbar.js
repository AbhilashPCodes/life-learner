"use client";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 
                    backdrop-blur-md 
                    bg-black/40 
                    border-b border-white/10">

      <div className="w-full py-5 pl-8">

        <div className="flex flex-col leading-none">
          <span className="text-xs tracking-[0.25em] font-medium text-white">
            LIFE
          </span>
          <span className="text-sm tracking-[0.25em] font-semibold text-amber-400">
            LEARNER
          </span>
        </div>

      </div>

    </nav>
  );
}