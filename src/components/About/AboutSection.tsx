import { about } from '../../data/about'
import BrandBadge from './BrandBadge'

function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative bg-white py-20 sm:py-24 dark:bg-slate-900"
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2
          id="about-title"
          className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100"
        >
          {about.title}
        </h2>
        <div className="mt-10 grid grid-cols-1 items-center gap-10 md:grid-cols-[20rem_minmax(0,1fr)] md:gap-12 lg:grid-cols-[24rem_minmax(0,1fr)]">
          <div className="mx-auto w-full max-w-[16rem] md:mx-0 md:max-w-none">
            <img
              src={about.photo}
              alt={about.photoAlt}
              loading="lazy"
              width={480}
              height={640}
              className="aspect-[3/4] w-full rounded-2xl object-cover"
            />
          </div>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="break-words">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className="mt-12 flex justify-center">
          <BrandBadge name={about.brandName} />
        </div>
      </div>
    </section>
  )
}

export default AboutSection
