import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import { ProjectStatusBadge } from '@/components/ProjectStatusBadge'
import RichText from '@/components/RichText'
import { Media } from '@/components/Media'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import React, { cache } from 'react'

import type { Project } from '@/payload-types'

import { generateMeta } from '@/utilities/generateMeta'
import { formatKES } from '@/utilities/formatPrice'

export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config: configPromise })
    const projects = await payload.find({
      collection: 'projects',
      draft: false,
      limit: 1000,
      overrideAccess: false,
      pagination: false,
      select: {
        slug: true,
      },
    })

    return projects.docs.map(({ slug }) => ({ slug }))
  } catch {
    return []
  }
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function ProjectPage({ params: paramsPromise }: Args) {
  const { slug = '' } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const url = `/projects/${decodedSlug}`
  const project = await queryProjectBySlug({ slug: decodedSlug })

  if (!project) return <PayloadRedirects url={url} />

  const price = formatKES(project.priceFrom)
  const gallery = project.gallery?.filter((item) => typeof item === 'object') || []

  return (
    <main className="brand-main pb-24 pt-24">
      <section className="border-b border-brand-outline/30 bg-brand-panel/55">
        <div className="container-brand grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Link className="brand-inline-link" href="/#projects">
              Back to projects
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <ProjectStatusBadge status={project.projectStatus} />
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-muted">
                {project.location}
              </span>
            </div>
            <h1 className="mt-6 font-display text-5xl leading-tight text-brand-primary sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-muted">{project.summary}</p>

            <div className="mt-8 grid gap-5 rounded-[1.5rem] border border-brand-outline/30 bg-white p-6 sm:grid-cols-2 lg:max-w-2xl lg:grid-cols-3">
              <div>
                <span className="brand-detail-label">Price from</span>
                <p className="mt-2 font-display text-3xl text-brand-primary">{price}</p>
              </div>
              <div>
                <span className="brand-detail-label">Plot size</span>
                <p className="mt-2 text-base font-semibold text-brand-ink">{project.plotSize}</p>
              </div>
              <div>
                <span className="brand-detail-label">Ownership</span>
                <p className="mt-2 text-base font-semibold text-brand-ink">Verified title</p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-brand-outline/30 bg-white shadow-[0_30px_100px_-60px_rgba(15,3,109,0.5)]">
            {typeof project.heroImage === 'object' && project.heroImage && (
              <Media
                className="h-full w-full"
                imgClassName="aspect-[4/4.2] h-full w-full object-cover"
                priority
                resource={project.heroImage}
                size="(min-width: 1024px) 42vw, 100vw"
              />
            )}
          </div>
        </div>
      </section>

      <section className="container-brand section-space grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="max-w-none rounded-[2rem] border border-brand-outline/30 bg-white p-8 shadow-[0_24px_80px_-54px_rgba(15,3,109,0.35)] sm:p-10">
            <h2 className="font-display text-4xl text-brand-primary">Project overview</h2>
            <RichText className="mt-6 max-w-none prose-headings:font-display prose-headings:text-brand-primary prose-p:text-brand-muted" data={project.body} enableGutter={false} />
          </div>

          {gallery.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-4xl text-brand-primary">Gallery</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {gallery.map((image) => (
                  <div
                    className="overflow-hidden rounded-[1.5rem] border border-brand-outline/30 bg-white"
                    key={image.id}
                  >
                    <Media
                      className="h-full w-full"
                      imgClassName="aspect-[4/3] h-full w-full object-cover"
                      resource={image}
                      size="(min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-8">
          {!!project.investmentHighlights?.length && (
            <div className="rounded-[2rem] border border-brand-outline/30 bg-brand-primary px-7 py-8 text-white shadow-[0_24px_80px_-54px_rgba(15,3,109,0.7)]">
              <h2 className="font-display text-3xl">Investment highlights</h2>
              <div className="mt-6 space-y-5">
                {project.investmentHighlights.map((item, index) => (
                  <div className="border-t border-white/12 pt-5 first:border-t-0 first:pt-0" key={index}>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    {item.description && (
                      <p className="mt-2 text-sm leading-7 text-white/78">{item.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {!!project.amenities?.length && (
            <div className="rounded-[2rem] border border-brand-outline/30 bg-white p-7 shadow-[0_20px_70px_-54px_rgba(15,3,109,0.35)]">
              <h2 className="font-display text-3xl text-brand-primary">What you get</h2>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-brand-muted">
                {project.amenities.map((item, index) => (
                  <li className="flex gap-3" key={index}>
                    <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent" />
                    <span>{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-[2rem] border border-brand-outline/30 bg-brand-panel p-7">
            <h2 className="font-display text-3xl text-brand-primary">Ready to reserve?</h2>
            <p className="mt-4 text-sm leading-7 text-brand-muted">
              Speak to the Home Point team to confirm availability, request a site visit, and review
              the current payment plan.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link className="brand-primary-button text-center" href="/#contact">
                Talk to an advisor
              </Link>
              <Link className="brand-outline-button text-center" href="/projects">
                View all projects
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </main>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const project = await queryProjectBySlug({ slug: decodedSlug })

  return generateMeta({ doc: project })
}

const queryProjectBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  try {
    const payload = await getPayload({ config: configPromise })

    const result = await payload.find({
      collection: 'projects',
      draft,
      limit: 1,
      overrideAccess: draft,
      pagination: false,
      where: {
        slug: {
          equals: slug,
        },
      },
    })

    return result.docs?.[0] || null
  } catch {
    return null
  }
})