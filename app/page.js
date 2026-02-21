import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="relative min-h-screen">

      <section className="relative min-h-screen flex items-center justify-center pt-32">

        {/* Background Wrapper */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/hero.jpg"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 -z-10"></div>

        {/* CONTENT */}
        <div className="relative z-20 text-center px-6 max-w-3xl text-white">

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight">
            Ideas Worth Sharing
            <br />
            Growth Worth Living
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-200">
            A space where leadership, technology, life learning and AI intersect 
            to inspire better thinking.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link href="/articles">
              <button className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:opacity-90 transition">
                See Articles
              </button>
            </Link>

            <Link href="/about">
              <button className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-black transition">
                About Me
              </button>
            </Link>
          </div>

        </div>

      </section>

    </main>
  );
}