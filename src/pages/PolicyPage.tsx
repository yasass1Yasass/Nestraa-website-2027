import { EFFECTIVE_DATE, type Policy } from '../data/policies'

export default function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <article className="mx-auto min-h-[60vh] max-w-3xl px-6 pb-24 pt-8">
      <h1 className="font-serif text-4xl text-white">{policy.title}</h1>
      <p className="mt-3 text-sm text-white/50">Effective date: {EFFECTIVE_DATE}</p>
      {policy.sections.map(([heading, paragraphs]) => (
        <section key={heading} className="mt-10">
          <h2 className="font-serif text-2xl text-gold-light">{heading}</h2>
          {paragraphs.map((text) => (
            <p key={text} className="mt-3 leading-7 text-white/75">{text}</p>
          ))}
        </section>
      ))}
    </article>
  )
}
