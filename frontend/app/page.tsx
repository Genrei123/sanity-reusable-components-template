import PageBuilder from '@/app/components/PageBuilder'
import {sanityFetch} from '@/sanity/lib/live'
import {getPageQuery} from '@/sanity/lib/queries'

export default async function HomePage() {
  const {data: page} = await sanityFetch({query: getPageQuery, params: {slug: 'home'}})

  if (!page) {
    return (
      <div className="container py-20">
        <h1 className="text-3xl">Create your home page</h1>
        <p className="mt-4 max-w-2xl text-gray-600">
          In Sanity Studio, create a Page with the slug <strong>home</strong>. Add components in
          Page builder, then open Presentation to preview your changes.
        </p>
      </div>
    )
  }

  return (
    <div className="my-12 lg:my-24">
      <div className="container border-b border-gray-100 pb-6">
        <h1 className="text-4xl text-gray-900 sm:text-5xl lg:text-7xl">{page.heading}</h1>
        {page.subheading && <p className="mt-4 text-lg text-gray-600">{page.subheading}</p>}
      </div>
      <PageBuilder page={page} />
    </div>
  )
}
