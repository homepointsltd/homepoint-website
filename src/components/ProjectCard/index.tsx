import { Media } from '@/components/Media'
import { ProjectStatusBadge } from '@/components/ProjectStatusBadge'
import type { Project } from '@/payload-types'
import { formatKES } from '@/utilities/formatPrice'
import Link from 'next/link'
import React from 'react'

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

type Props = {
  doc: ProjectCardData
}

export const ProjectCard: React.FC<Props> = ({ doc }) => {
  const price = formatKES(doc.priceFrom)

  return (
    <Link
      className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-brand-outline/40 bg-white shadow-[0_22px_80px_-48px_rgba(15,3,109,0.45)] transition-transform duration-300 hover:-translate-y-1"
      href={`/projects/${doc.slug}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-panel">
        {typeof doc.heroImage === 'object' && doc.heroImage && (
          <Media
            className="h-full w-full"
            imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            resource={doc.heroImage}
            size="(min-width: 1024px) 33vw, 100vw"
          />
        )}
        <ProjectStatusBadge className="absolute left-5 top-5" status={doc.projectStatus} />
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-muted">
            {doc.location}
          </p>
          <div>
            <h3 className="font-display text-3xl text-brand-primary">{doc.title}</h3>
            <p className="mt-3 text-sm leading-7 text-brand-muted">{doc.summary}</p>
          </div>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-3 border-t border-brand-outline/30 pt-5 text-sm">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-muted">
              Price from
            </span>
            <span className="mt-2 block font-display text-2xl text-brand-primary">{price}</span>
          </div>
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-muted">
              Plot size
            </span>
            <span className="mt-2 block text-base font-semibold text-brand-ink">{doc.plotSize}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}