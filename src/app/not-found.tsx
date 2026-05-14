import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <main className="w-full h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
        {/* Grain overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.04] z-50 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/10 via-black to-black opacity-60 z-0" />

        <div className="relative z-10 text-center flex flex-col items-center px-4">
          <div className="font-display text-[15rem] leading-none text-gold/20 select-none pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10">
            404
          </div>
          
          <div className="w-[1px] h-16 bg-gold mb-8" />
          
          <h1 className="font-display text-4xl md:text-5xl text-text mb-4">
            Scene <span className="font-accent italic text-gold">Missing</span>
          </h1>
          
          <p className="font-sans text-sm text-text-muted tracking-widest uppercase mb-12">
            The page you're looking for has been cut from the final edit.
          </p>

          <Link
            href="/"
            className="font-sans font-medium text-xs tracking-[0.2em] uppercase py-4 px-8 border border-gold text-gold hover:bg-gold hover:text-black transition-colors"
          >
            Return to Homepage
          </Link>
        </div>
      </main>
    </>
  );
}
