import type { Metadata } from 'next'

import type { Project } from '@/payload-types'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'

import { ProjectCard } from '@/components/ProjectCard'

export const dynamic = 'force-static'
export const revalidate = 600

type ProjectCardData = Pick<
  Project,
  | 'heroImage'
  | 'location'
  | 'plotSize'
  | 'priceFrom'
  | 'projectStatus'
  | 'slug'
  | 'summary'
  | 'title'
>

export default async function ProjectsPage() {
  let projects: ProjectCardData[] = []

  try {
    const payload = await getPayload({ config: configPromise })

    const result = await payload.find({
      collection: 'projects',
      depth: 1,
      limit: 24,
      overrideAccess: false,
      sort: '-featured',
      select: {
        title: true,
        slug: true,
        summary: true,
        projectStatus: true,
        location: true,
        plotSize: true,
        priceFrom: true,
        heroImage: true,
      },
    })

    projects = result.docs
  } catch {
    projects = projects
  }

  return (
    <main className="brand-main pt-28 pb-24">
      <section className="container-brand">
        <div className="mx-auto max-w-3xl text-center">
          <p className="brand-kicker">Available land investment opportunities</p>
          <h1 className="mt-4 font-display text-5xl text-brand-primary sm:text-6xl">
            Explore our current projects.
          </h1>
          <p className="mt-6 text-lg leading-8 text-brand-muted">
            Each project is curated around title clarity, future infrastructure growth, and a
            straightforward acquisition process for local and diaspora buyers.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} doc={project} />
          ))}
        </div>
      </section>
    </main>
  )
}

export const metadata: Metadata = {
  title: 'Projects | Home Point Investments',
  description: 'Browse verified land investment projects by Home Point Investments.',
}