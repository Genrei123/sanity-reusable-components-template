import {isImageWithAsset} from '@sanity/image-url'

import Image from '@/app/components/SanityImage'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ServicesGridProps = {block: ExtractPageBuilderType<'servicesGrid'>}

export default function ServicesGrid({block}: ServicesGridProps) {
  return (
    <section className="container my-12 md:my-20">
      {(block.heading || block.description) && (
        <div className="mb-8 max-w-3xl md:mb-10">
          {block.heading && <h2 className="text-3xl text-gray-900 md:text-4xl">{block.heading}</h2>}
          {block.description && (
            <p className="mt-3 text-base leading-relaxed text-gray-600">{block.description}</p>
          )}
        </div>
      )}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {block.services?.map((service) => (
          <article key={service._key} className="min-w-0">
            {isImageWithAsset(service.image) && (
              <Image
                value={service.image}
                alt={service.image.alt || ''}
                width={800}
                mode="cover"
                className="aspect-[4/3] w-full object-cover"
              />
            )}
            <div className="pt-5">
              {service.heading && <h3 className="text-xl text-gray-900">{service.heading}</h3>}
              {service.subheading && (
                <p className="mt-2 whitespace-pre-line leading-relaxed text-gray-600">
                  {service.subheading}
                </p>
              )}
              {service.price && <p className="mt-4 font-semibold text-gray-900">{service.price}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
