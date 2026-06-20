import { workshop } from '../data/workshop';

const heroTags = ['AGES 8–14', 'ONLINE', '4 WEEKS'];

function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="circuit" width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M0 32H24M40 32H64M32 0V24M32 40V64"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="32" cy="32" r="3" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit)" />
      </svg>

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {heroTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-paper/25 px-3 py-1 font-mono text-xs tracking-wide text-paper/80"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          {workshop.title}
        </h1>

        <p className="mt-3 font-display text-lg font-medium text-spark sm:text-xl">
          {workshop.tagline}
        </p>

        <p className="mt-6 max-w-xl text-base text-paper/80 sm:text-lg">
          {workshop.description}
        </p>

        <div className="mt-10">
          <a
            href="#register"
            className="inline-flex items-center justify-center rounded-lg bg-spark px-8 py-3.5 font-display text-base font-semibold text-ink shadow-lg shadow-spark/20 transition hover:bg-spark/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          >
            Enroll Now
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;