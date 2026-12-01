import {ExtractPageBuilderType} from '@/sanity/lib/types'

type QuoteProps = {block: ExtractPageBuilderType<'quoteSection'>}

export default function QuoteSection({block}: QuoteProps) {
  return (
    <section className="container my-12 md:my-20">
      <figure className="border-l-4 border-brand bg-gray-50 px-7 py-9 md:px-12 md:py-12">
        <blockquote className="max-w-3xl text-2xl leading-snug tracking-tight text-gray-900 md:text-4xl">
          {block.quote}
        </blockquote>
        {(block.attribution || block.context) && (
          <figcaption className="mt-6 text-sm text-gray-600">
            {block.attribution && (
              <span className="font-semibold text-gray-900">{block.attribution}</span>
            )}
            {block.attribution && block.context && <span> · </span>}
            {block.context}
          </figcaption>
        )}
      </figure>
    </section>
  )
}
