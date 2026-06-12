import type { Metadata } from 'next'

import { CMSLink } from '@/components/Link'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { Media } from '@/components/Media'
import { ProjectStatusBadge } from '@/components/ProjectStatusBadge'
import configPromise from '@payload-config'
import { CheckCheck, CreditCard, Handshake } from 'lucide-react'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import React, { cache } from 'react'

import type { Page } from '@/payload-types'

import { generateMeta } from '@/utilities/generateMeta'
import { formatKES } from '@/utilities/formatPrice'
import { ProjectCard } from '@/components/ProjectCard'

const fallbackTrustPoints = [
	{ icon: 'verified', label: 'Verified titles' },
	{ icon: 'payments', label: 'Flexible payment plans' },
	{ icon: 'handshake', label: 'Trusted partner process' },
] as const

const heroTrustIcons = {
	handshake: Handshake,
	payments: CreditCard,
	verified: CheckCheck,
} as const

const fallbackReasons = [
	{
		title: 'Verified ownership',
		description: 'Every project goes through due diligence before it reaches your shortlist.',
	},
	{
		title: 'Strategic locations',
		description: 'We focus on growth corridors shaped by roads, utilities, and settlement demand.',
	},
	{
		title: 'Flexible payments',
		description: 'Installment plans help buyers enter the market without compromising title integrity.',
	},
	{
		title: 'Clear guidance',
		description: 'From reservation to transfer, the process is explained and documented step by step.',
	},
	{
		title: 'Diaspora friendly',
		description: 'Remote buyers get structured updates, documentation support, and transparent follow-up.',
	},
	{
		title: 'Long-term wealth lens',
		description: 'We position land as a disciplined asset for families building future security.',
	},
]

const fallbackStats = [
	{ value: '15+', label: 'Projects delivered' },
	{ value: '1,200+', label: 'Clients served' },
	{ value: '500+', label: 'Acres sold' },
	{ value: '10+', label: 'Years experience' },
]

const journeySteps = [
	{
		title: 'Browse projects',
		description:
			'Explore our curated selection of high-growth land investment opportunities across trusted growth corridors.',
	},
	{
		title: 'Schedule site visit',
		description:
			'Book a consultation or site tour to assess the location, access roads, and long-term value proposition.',
	},
	{
		title: 'Reserve your plot',
		description:
			'Secure the plot that fits your investment plan with a commitment fee and guided reservation process.',
	},
	{
		title: 'Complete payment',
		description:
			'Choose between cash settlement or an agreed installment plan structured around your timeline.',
	},
	{
		title: 'Receive ownership',
		description:
			'Finalize the transfer and receive your ownership documents with transparent follow-up from the team.',
	},
]

export default async function HomePage() {
	const { isEnabled: draft } = await draftMode()
	const payload = await getPayload({ config: configPromise })

	const [homePageData, featuredProjects, latestPosts] = await Promise.all([
		payload.findGlobal({
			slug: 'homePage',
			depth: 1,
			draft,
		}).catch(() => null),
		payload.find({
			collection: 'projects',
			depth: 1,
			draft,
			limit: 3,
			overrideAccess: draft,
			sort: '-updatedAt',
			where: {
				featured: {
					equals: true,
				},
			},
		}).then((result) => result.docs).catch(() => []),
		payload.find({
			collection: 'posts',
			depth: 1,
			draft,
			limit: 3,
			overrideAccess: draft,
			sort: '-publishedAt',
			select: {
				title: true,
				slug: true,
				meta: true,
				publishedAt: true,
			},
		}).then((result) => result.docs).catch(() => []),
	])

	const projects = featuredProjects
	const heroProject = projects[0]
	const trustPoints = homePageData?.trustPoints?.length ? homePageData.trustPoints : fallbackTrustPoints
	const reasons = homePageData?.reasons?.length ? homePageData.reasons : fallbackReasons
	const stats = homePageData?.stats?.length ? homePageData.stats : fallbackStats
	const testimonial = homePageData?.testimonial?.quote
		? homePageData.testimonial
		: {
				quote:
					'Their process felt clear from the first conversation. I knew what I was buying, what documents to expect, and how long each step would take.',
				name: 'Stephen K. Mutua',
				role: 'Landowner and returning client',
			}
	const contact = homePageData?.contact || {}
	const heroTitle = homePageData?.heroTitle || 'Invest in land. Build wealth. Secure your future.'
	const heroDescription =
		homePageData?.heroDescription ||
		'Home Point Investments helps Kenyan and diaspora buyers acquire verified land in strong growth locations through a premium, transparent process.'
	const heroImage =
		typeof homePageData?.heroImage === 'object' && homePageData.heroImage
			? homePageData.heroImage
			: typeof heroProject?.heroImage === 'object'
				? heroProject.heroImage
				: null

	return (
		<main className="brand-main overflow-hidden">
			{draft && <LivePreviewListener />}

			<section className="relative flex min-h-screen items-center justify-center overflow-hidden border-b border-brand-outline/20 pt-20 text-white">
				<div className="absolute inset-0">
					{heroImage ? (
						<Media
							className="h-full w-full"
							imgClassName="h-full w-full object-cover"
							priority
							resource={heroImage}
							size="100vw"
						/>
					) : (
						<div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(194,193,255,0.2),_transparent_35%),linear-gradient(180deg,#312d45_0%,#0f036d_55%,#120447_100%)]" />
					)}
					<div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,3,109,0.72)_0%,rgba(15,3,109,0.42)_45%,rgba(15,3,109,0.76)_100%)]" />
				</div>

				<div className="container-brand relative z-10 pb-14 pt-14 text-center">
					<p className="mx-auto max-w-3xl text-sm font-semibold uppercase tracking-[0.32em] text-white/82">
						{homePageData?.eyebrow || 'Premium land and wealth creation'}
					</p>
					<h1 className="mx-auto mt-6 max-w-5xl font-display text-5xl leading-[1.02] text-white sm:text-6xl xl:text-7xl">
						{heroTitle}
					</h1>
					<p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-white/82 sm:text-xl sm:leading-9">
						{heroDescription}
					</p>

					<div className="mt-10 flex flex-col items-center justify-center gap-4 md:flex-row">
						{homePageData?.links?.length ? (
							homePageData.links.slice(0, 2).map(({ link }, index) => (
								<CMSLink
									className={
										index === 0
											? 'brand-primary-button border-brand-accent bg-brand-accent text-white hover:bg-[#9d171d]'
											: 'brand-outline-button border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white'
									}
									key={index}
									{...link}
								/>
							))
						) : (
							<>
								<Link className="brand-primary-button border-brand-accent bg-brand-accent text-white hover:bg-[#9d171d]" href="/#projects">
									View available projects
								</Link>
								<Link className="brand-outline-button border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white" href="/#contact">
									Book a site visit
								</Link>
							</>
						)}
					</div>

					<div className="mx-auto mt-16 grid max-w-5xl gap-4 md:grid-cols-3">
						{trustPoints.slice(0, 3).map((point) => {
							const Icon = heroTrustIcons[point.icon as keyof typeof heroTrustIcons] || CheckCheck

							return (
								<div
									className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
									key={`${point.icon}-${point.label}`}
								>
									<Icon className="h-5 w-5 text-brand-accent" />
									<span className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
										{point.label}
									</span>
								</div>
							)
						})}
					</div>

					{heroProject ? (
						<div className="mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-4 text-sm text-white/82">
							<ProjectStatusBadge className="bg-white/90 text-brand-primary" status={heroProject.projectStatus} />
							<span className="uppercase tracking-[0.18em]">{heroProject.location}</span>
							<span>{formatKES(heroProject.priceFrom)}</span>
							<span>{heroProject.plotSize}</span>
							<Link className="font-semibold text-white underline decoration-white/35 underline-offset-4 hover:decoration-white" href={`/projects/${heroProject.slug}`}>
								View {heroProject.title}
							</Link>
						</div>
					) : null}
				</div>
			</section>

			<section className="container-brand section-space" id="projects">
				<div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
					<div className="max-w-2xl">
						<p className="brand-kicker">Featured projects</p>
						<h2 className="mt-4 font-display text-4xl text-brand-primary sm:text-5xl">
							Land positioned for long-term value.
						</h2>
						<p className="mt-4 text-lg leading-8 text-brand-muted">
							A curated set of projects for buyers who care about title integrity, growth potential,
							and a disciplined acquisition experience.
						</p>
					</div>
					<Link className="brand-inline-link" href="/projects">
						View all projects
					</Link>
				</div>

				<div className="mt-12 grid gap-7 lg:grid-cols-3">
					{projects.length > 0 ? (
						projects.map((project) => <ProjectCard doc={project} key={project.slug} />)
					) : (
						<div className="rounded-[2rem] border border-dashed border-brand-outline/60 bg-brand-panel p-8 text-brand-muted lg:col-span-3">
							Featured projects will appear here after they are created and marked as featured in the CMS.
						</div>
					)}
				</div>
			</section>

			<section className="bg-brand-navy py-20 text-white" id="about">
				<div className="container-brand">
					<div className="max-w-3xl">
						<p className="brand-kicker text-white/65">About us</p>
						<h2 className="mt-4 font-display text-4xl sm:text-5xl">{homePageData?.aboutHeading || 'Why choose Home Point?'}</h2>
						<p className="mt-5 text-lg leading-8 text-white/74">
							{homePageData?.aboutDescription ||
								'We combine institutional discipline with a premium client experience so land acquisition feels credible, clear, and worth committing to.'}
						</p>
					</div>

					<div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
						{reasons.map((reason) => (
							<div className="rounded-[1.7rem] border border-white/10 bg-white/5 p-7 backdrop-blur-sm" key={reason.title}>
								<h3 className="font-display text-2xl">{reason.title}</h3>
								<p className="mt-4 text-sm leading-7 text-white/72">{reason.description}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="border-y border-brand-outline/30 bg-brand-primary py-14 text-white">
				<div className="container-brand grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
					{stats.map((stat) => (
						<div key={stat.label}>
							<p className="font-display text-5xl">{stat.value}</p>
							<p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-white/68">
								{stat.label}
							</p>
						</div>
					))}
				</div>
			</section>

			<section className="container-brand section-space" id="timeline">
				<div className="mx-auto max-w-3xl text-center">
					<p className="brand-kicker">How it works</p>
					<h2 className="mt-4 font-display text-4xl text-brand-primary sm:text-5xl">
						Your investment journey.
					</h2>
					<p className="mt-4 text-lg leading-8 text-brand-muted">
						A simple, transparent process designed to take you from first inquiry to secure ownership.
					</p>
				</div>

				<div className="relative mx-auto mt-16 max-w-6xl">
					<div className="absolute bottom-0 left-5 top-0 w-px bg-brand-outline/70 md:left-1/2 md:-translate-x-1/2" />
					<div className="space-y-7 md:space-y-9">
						{journeySteps.map((step, index) => {
							const isRightAligned = index % 2 === 0
							const isFinalStep = index === journeySteps.length - 1

							return (
								<div
									className={`relative flex flex-col gap-4 md:items-center ${
										isRightAligned ? 'md:flex-row' : 'md:flex-row-reverse'
									}`}
									key={step.title}
								>
									<div
										className={`ml-14 rounded-[1.7rem] border p-6 shadow-[0_20px_70px_-56px_rgba(15,3,109,0.2)] md:ml-0 md:w-[calc(50%-2.75rem)] ${
											isFinalStep
												? 'border-brand-accent bg-brand-accent text-white shadow-[0_28px_90px_-50px_rgba(187,0,19,0.55)]'
												: 'border-brand-outline/35 bg-white'
										} ${isRightAligned ? 'md:text-right' : 'md:text-left'}`}
									>
										<h3 className={`text-2xl ${isFinalStep ? 'text-white' : 'text-brand-primary'}`}>{step.title}</h3>
										<p className={`mt-3 text-sm leading-7 ${isFinalStep ? 'text-white/88' : 'text-brand-muted'}`}>
											{step.description}
										</p>
									</div>

									<div className="absolute left-0 top-7 flex h-10 w-10 items-center justify-center rounded-full border-4 border-brand-surface bg-brand-accent text-sm font-semibold text-white md:left-1/2 md:-translate-x-1/2">
										{index + 1}
									</div>

									<div className="hidden md:block md:w-[calc(50%-2.75rem)]" />
								</div>
							)
						})}
					</div>
				</div>
			</section>

			<section className="bg-white py-20" id="blog">
				<div className="container-brand">
					<div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
						<div className="max-w-2xl">
							<p className="brand-kicker">Insights</p>
							<h2 className="mt-4 font-display text-4xl text-brand-primary sm:text-5xl">
								Guidance for better land investment decisions.
							</h2>
						</div>
						<Link className="brand-inline-link" href="/posts">
							Browse all articles
						</Link>
					</div>

					<div className="mt-12 grid gap-7 lg:grid-cols-3">
									{latestPosts.map((post) => {
							const image = typeof post.meta?.image === 'object' ? post.meta.image : null

							return (
								<Link
									className="group overflow-hidden rounded-[1.7rem] border border-brand-outline/30 bg-brand-panel shadow-[0_20px_70px_-56px_rgba(15,3,109,0.35)]"
									href={`/posts/${post.slug}`}
									key={post.slug}
								>
									{image && (
										<Media
											className="h-full w-full"
											imgClassName="aspect-[4/2.8] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
											resource={image}
											size="(min-width: 1024px) 33vw, 100vw"
										/>
									)}
									<div className="p-7">
										<p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-muted">
											{post.publishedAt
												? new Intl.DateTimeFormat('en-KE', {
														day: 'numeric',
														month: 'short',
														year: 'numeric',
													}).format(new Date(post.publishedAt))
												: 'Insight'}
										</p>
										<h3 className="mt-4 font-display text-3xl text-brand-primary">{post.title}</h3>
										{post.meta?.description && (
											<p className="mt-4 text-sm leading-7 text-brand-muted">{post.meta.description}</p>
										)}
									</div>
								</Link>
							)
						})}
					</div>
				</div>
			</section>

			<section className="container-brand section-space" id="testimonials">
				<div className="grid gap-8 overflow-hidden rounded-[2.2rem] border border-brand-outline/30 bg-[linear-gradient(135deg,#ffffff_0%,#f1ebff_100%)] p-8 shadow-[0_24px_90px_-60px_rgba(15,3,109,0.38)] lg:grid-cols-[0.7fr_1.3fr] lg:p-12">
					<div className="rounded-[1.8rem] bg-brand-primary p-8 text-white">
						<p className="brand-kicker text-white/65">Client perspective</p>
						<h2 className="mt-4 font-display text-4xl">Invest with peace of mind.</h2>
					</div>
					<div className="flex flex-col justify-center">
						<p className="font-display text-3xl leading-[1.35] text-brand-primary sm:text-4xl">
							“{testimonial.quote}”
						</p>
						<div className="mt-8">
							<p className="text-lg font-semibold text-brand-ink">{testimonial.name}</p>
							<p className="mt-1 text-sm uppercase tracking-[0.16em] text-brand-muted">
								{testimonial.role}
							</p>
						</div>
					</div>
				</div>
			</section>

			<section className="border-t border-brand-outline/30 bg-brand-panel py-20" id="contact">
				<div className="container-brand grid gap-10 lg:grid-cols-[1fr_1fr]">
					<div>
						<p className="brand-kicker">Contact</p>
						<h2 className="mt-4 font-display text-4xl text-brand-primary sm:text-5xl">
							{contact.heading || 'Speak to our advisory team.'}
						</h2>
						<p className="mt-5 max-w-2xl text-lg leading-8 text-brand-muted">
							{contact.description ||
								'Share your budget, preferred region, and timeline. We will guide you to the most suitable projects and the next concrete step.'}
						</p>

						<div className="mt-8 grid gap-4 sm:grid-cols-2">
							<div className="rounded-[1.5rem] border border-brand-outline/35 bg-white p-6">
								<p className="brand-detail-label">Office</p>
								<p className="mt-3 text-base leading-7 text-brand-ink">
									{contact.address || 'Gituamba Plaza, 2nd Floor, Ruiru Town, Kenya'}
								</p>
							</div>
							<div className="rounded-[1.5rem] border border-brand-outline/35 bg-white p-6">
								<p className="brand-detail-label">Phone</p>
								<div className="mt-3 space-y-2 text-base text-brand-ink">
									<a className="brand-inline-link" href={`tel:${contact.primaryPhone || '+254700000000'}`}>
										{contact.primaryPhone || '+254 700 000 000'}
									</a>
									<a className="brand-inline-link block" href={`tel:${contact.secondaryPhone || '+254711000000'}`}>
										{contact.secondaryPhone || '+254 711 000 000'}
									</a>
								</div>
							</div>
						</div>
					</div>

					<div className="rounded-[2rem] border border-brand-outline/35 bg-white p-8 shadow-[0_24px_90px_-60px_rgba(15,3,109,0.38)]">
						<h3 className="font-display text-3xl text-brand-primary">Ready to move?</h3>
						<p className="mt-4 text-base leading-7 text-brand-muted">
							Use the fastest channel that works for you. For image-heavy project packs and quick answers, WhatsApp is usually the best start.
						</p>

						<div className="mt-8 space-y-4">
							<a className="brand-primary-button flex justify-center" href={contact.whatsAppUrl || 'https://wa.me/254700000000'} rel="noreferrer" target="_blank">
								Chat on WhatsApp
							</a>
							<a className="brand-outline-button flex justify-center" href={`mailto:${contact.email || 'hello@homepointinvestments.co.ke'}`}>
								Send an email
							</a>
							<a className="brand-outline-button flex justify-center" href="/projects">
								Review current inventory
							</a>
						</div>

						<div className="mt-8 rounded-[1.5rem] bg-brand-primary px-6 py-5 text-white">
							<p className="text-sm uppercase tracking-[0.18em] text-white/68">Email</p>
							<p className="mt-2 text-lg font-semibold">{contact.email || 'hello@homepointinvestments.co.ke'}</p>
						</div>
					</div>
				</div>
			</section>
		</main>
	)
}

export async function generateMetadata(): Promise<Metadata> {
	const page = await queryHomePageMeta()

	return page
		? generateMeta({ doc: page })
		: {
				title: 'Home Point Investments',
				description: 'Premium land investment website built with Payload CMS and Next.js.',
			}
}

const queryHomePageMeta = cache(async () => {
	const payload = await getPayload({ config: configPromise })

	const result = await payload.find({
		collection: 'pages',
		draft: false,
		limit: 1,
		overrideAccess: false,
		pagination: false,
		where: {
			slug: {
				equals: 'home',
			},
		},
	})

	return (result.docs?.[0] as Page | null) || null
})
