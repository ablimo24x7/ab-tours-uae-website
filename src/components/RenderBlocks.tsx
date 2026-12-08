import React from 'react'
import { AdventuresRail } from '@/components/AdventuresRail'
import {
  GeneralBlockRenderer,
  type GeneralBlockContextData,
} from '@/components/GeneralBlockRenderer'
import {
  mapAdventure,
  mapB2BService,
  mapEmirate,
  mapHolidayStyle,
  mapPackage,
  mediaToAsset,
  mediaToUrl,
} from '@/content/cmsMappers'
import { homepageBlocks } from '@/content/static/homepage'
import type {
  AdventureItem,
  B2BServiceItem,
  DayTripItem,
  DestinationItem,
  EmirateItem,
  FilmChapterItem,
  GuideItem,
  HeroSlide,
  HolidayStyleItem,
  HomepageBlock,
  MomentPhotoItem,
  MoodFilterItem,
  PackageItem,
} from '@/content/types'
import type {
  Adventure,
  B2BService,
  Emirate,
  HolidayStyle,
  Media,
  Package,
  Partner,
} from '@/payload-types'
import { B2BAccordionBlock } from './blocks/B2BAccordionBlock'
import { ContactRowsBlock } from './blocks/ContactRowsBlock'
import { EmiratesRailBlock } from './blocks/EmiratesRailBlock'
import { FilmChaptersBlock } from './blocks/FilmChaptersBlock'
import { GuidesGridBlock } from './blocks/GuidesGridBlock'
import { HeroSliderBlock } from './blocks/HeroSliderBlock'
import { HolidayStylesFilterBlock } from './blocks/HolidayStylesFilterBlock'
import { MomentsWallBlock } from './blocks/MomentsWallBlock'
import { PackagesStackBlock } from './blocks/PackagesStackBlock'
import { PartnersStripBlock } from './blocks/PartnersStripBlock'
import { PlanBarBlock } from './blocks/PlanBarBlock'
import { SeasonCampaignBlock } from './blocks/SeasonCampaignBlock'
import { SpinCompassBlock } from './blocks/SpinCompassBlock'
import { StatementBlock } from './blocks/StatementBlock'
import { ThingsToDoBlock } from './blocks/ThingsToDoBlock'

export interface RenderBlocksContextData {
  dayTrips: DayTripItem[]
  packages: PackageItem[]
  adventures: AdventureItem[]
  holidayStyles: HolidayStyleItem[]
  destinations: DestinationItem[]
  emirates: EmirateItem[]
  b2bServices: B2BServiceItem[]
  partners: Array<{
    id: string
    label: string
    logoUrl?: string
    logoAlt?: string
    website?: string
  }>
  guides: GuideItem[]
  general?: GeneralBlockContextData
}

export type AnyBlock =
  | (HomepageBlock & {
      settings?: { hidden?: boolean; anchorId?: string; theme?: 'light' | 'dark' }
    })
  | (Record<string, unknown> & {
      blockType: string
      settings?: { hidden?: boolean; anchorId?: string; theme?: 'light' | 'dark' }
    })

function getDefaultBlock<T extends HomepageBlock['blockType']>(
  blockType: T,
): Extract<HomepageBlock, { blockType: T }> {
  const found = homepageBlocks.find((b) => b.blockType === blockType)
  return found as Extract<HomepageBlock, { blockType: T }>
}

function asMedia(val: unknown): number | Media | null | undefined {
  if (typeof val === 'number' || (typeof val === 'object' && val !== null)) {
    return val as number | Media
  }
  return undefined
}

function asObjects<T extends object>(arr: unknown): T[] {
  if (!Array.isArray(arr)) return []
  return arr.filter((item): item is T => typeof item === 'object' && item !== null)
}

export function RenderBlocks({
  blocks,
  data,
}: {
  blocks: AnyBlock[]
  data: RenderBlocksContextData
}) {
  return (
    <>
      {blocks.map((block, index) => {
        if ('settings' in block && block.settings?.hidden) {
          return null
        }

        const key = `${block.blockType}-${index}`
        const raw = block as Record<string, unknown>
        const settings = block.settings

        switch (block.blockType) {
          case 'heroSlider': {
            const def = getDefaultBlock('heroSlider')
            const rawSlides = Array.isArray(raw.slides) ? raw.slides : []
            const slides: HeroSlide[] =
              rawSlides.length > 0
                ? rawSlides.map((s: Record<string, unknown>, i: number) => {
                    const fallbackSlide = def.slides[i % def.slides.length]
                    return {
                      videoUrl:
                        typeof s.videoUrl === 'string'
                          ? s.videoUrl
                          : mediaToUrl(asMedia(s.video)) || fallbackSlide.videoUrl,
                      fallbackImage:
                        s.fallbackImage &&
                        typeof s.fallbackImage === 'object' &&
                        'url' in s.fallbackImage &&
                        typeof (s.fallbackImage as { url?: unknown }).url === 'string'
                          ? mediaToAsset(
                              asMedia(s.fallbackImage),
                              String(s.headline || fallbackSlide.headline),
                            )
                          : fallbackSlide.fallbackImage,
                      locationLabel:
                        typeof s.locationLabel === 'string' && s.locationLabel
                          ? s.locationLabel
                          : fallbackSlide.locationLabel,
                      headline:
                        typeof s.headline === 'string' && s.headline
                          ? s.headline
                          : fallbackSlide.headline,
                    }
                  })
                : def.slides
            return (
              <HeroSliderBlock
                key={key}
                slides={slides}
                filmButtonLabel={
                  typeof raw.filmButtonLabel === 'string' && raw.filmButtonLabel
                    ? raw.filmButtonLabel
                    : def.filmButtonLabel
                }
                filmAnchorId={
                  typeof raw.filmAnchorId === 'string' && raw.filmAnchorId
                    ? raw.filmAnchorId
                    : def.filmAnchorId
                }
              />
            )
          }

          case 'planBar': {
            const def = getDefaultBlock('planBar')
            const rawDates = Array.isArray(raw.dateOptions) ? raw.dateOptions : []
            const dateOptions: string[] =
              rawDates.length > 0
                ? rawDates
                    .map((d) =>
                      typeof d === 'string'
                        ? d
                        : typeof d === 'object' && d !== null && 'label' in d
                          ? String((d as { label: unknown }).label)
                          : '',
                    )
                    .filter(Boolean)
                : def.dateOptions
            return (
              <PlanBarBlock
                key={key}
                exploreLabel={
                  typeof raw.exploreLabel === 'string' && raw.exploreLabel
                    ? raw.exploreLabel
                    : def.exploreLabel
                }
                datesLabel={
                  typeof raw.datesLabel === 'string' && raw.datesLabel
                    ? raw.datesLabel
                    : def.datesLabel
                }
                submitLabel={
                  typeof raw.submitLabel === 'string' && raw.submitLabel
                    ? raw.submitLabel
                    : def.submitLabel
                }
                dateOptions={dateOptions}
                exploreGroups={
                  Array.isArray(raw.exploreGroups)
                    ? (raw.exploreGroups as typeof def.exploreGroups)
                    : def.exploreGroups
                }
              />
            )
          }

          case 'thingsToDo': {
            const def = getDefaultBlock('thingsToDo')
            const rawMoods = Array.isArray(raw.moods) ? raw.moods : []
            const moods: MoodFilterItem[] =
              rawMoods.length > 0
                ? rawMoods.map((m: Record<string, unknown>, mIdx: number) => {
                    const defMood = def.moods[mIdx % def.moods.length]
                    const rawItems = Array.isArray(m.items) ? m.items : []
                    return {
                      name: typeof m.name === 'string' ? m.name : defMood.name,
                      line: typeof m.line === 'string' ? m.line : defMood.line,
                      iconKey: (typeof m.iconKey === 'string'
                        ? m.iconKey
                        : defMood.iconKey) as MoodFilterItem['iconKey'],
                      items:
                        rawItems.length > 0
                          ? rawItems.map((it: Record<string, unknown>, iIdx: number) => {
                              const defItem = defMood.items[iIdx % defMood.items.length]
                              const emObj =
                                typeof it.emirate === 'object' && it.emirate
                                  ? (it.emirate as Emirate)
                                  : null
                              const actObj =
                                typeof it.activity === 'object' &&
                                it.activity &&
                                'slug' in it.activity
                                  ? (it.activity as { slug?: string })
                                  : null
                              return {
                                title:
                                  typeof it.title === 'string' ? it.title : defItem.title,
                                emirateSlug:
                                  typeof it.emirateSlug === 'string'
                                    ? it.emirateSlug
                                    : emObj?.slug || defItem.emirateSlug,
                                emirateName:
                                  typeof it.emirateName === 'string'
                                    ? it.emirateName
                                    : emObj?.name || defItem.emirateName,
                                image:
                                  it.image &&
                                  typeof it.image === 'object' &&
                                  'url' in it.image
                                    ? mediaToAsset(
                                        asMedia(it.image),
                                        String(it.title || defItem.title),
                                      )
                                    : defItem.image,
                                href: actObj?.slug
                                  ? `/uae-experiences/activities/${actObj.slug}`
                                  : typeof it.href === 'string'
                                    ? it.href
                                    : typeof it.link === 'string' && it.link
                                      ? it.link
                                      : defItem.href,
                              }
                            })
                          : defMood.items,
                    }
                  })
                : def.moods
            return (
              <ThingsToDoBlock
                key={key}
                eyebrow={
                  typeof raw.eyebrow === 'string' && raw.eyebrow
                    ? raw.eyebrow
                    : def.eyebrow
                }
                heading={
                  typeof raw.heading === 'string' && raw.heading
                    ? raw.heading
                    : def.heading
                }
                intro={
                  typeof raw.intro === 'string' && raw.intro ? raw.intro : def.intro
                }
                linkLabel={
                  typeof raw.linkLabel === 'string' && raw.linkLabel
                    ? raw.linkLabel
                    : def.linkLabel
                }
                linkHref={
                  typeof raw.linkHref === 'string' && raw.linkHref
                    ? raw.linkHref
                    : def.linkHref
                }
                allLabel={
                  typeof raw.allLabel === 'string' && raw.allLabel
                    ? raw.allLabel
                    : def.allLabel
                }
                moods={moods}
                dayTrips={data.dayTrips}
              />
            )
          }

          case 'packagesStack': {
            const def = getDefaultBlock('packagesStack')
            const selectedPackages = asObjects<Package>(raw.packages)
            const packages =
              selectedPackages.length > 0
                ? selectedPackages.map(mapPackage)
                : data.packages
            return (
              <PackagesStackBlock
                key={key}
                eyebrow={
                  typeof raw.eyebrow === 'string' && raw.eyebrow
                    ? raw.eyebrow
                    : def.eyebrow
                }
                heading={
                  typeof raw.heading === 'string' && raw.heading
                    ? raw.heading
                    : def.heading
                }
                intro={
                  typeof raw.intro === 'string' && raw.intro ? raw.intro : def.intro
                }
                linkLabel={
                  typeof raw.linkLabel === 'string' && raw.linkLabel
                    ? raw.linkLabel
                    : def.linkLabel
                }
                linkHref={
                  typeof raw.linkHref === 'string' && raw.linkHref
                    ? raw.linkHref
                    : def.linkHref
                }
                packages={packages}
              />
            )
          }

          case 'adventuresRail': {
            const def = getDefaultBlock('adventuresRail')
            let items = data.adventures
            if (
              raw.source === 'emirate' &&
              typeof raw.emirate === 'object' &&
              raw.emirate !== null &&
              'slug' in raw.emirate
            ) {
              const slug = (raw.emirate as Emirate).slug
              items = data.adventures.filter((a) => a.emirate === slug)
            } else if (raw.source === 'selected') {
              const selected = asObjects<Adventure>(raw.selectedAdventures)
              if (selected.length > 0) items = selected.map(mapAdventure)
            }
            return (
              <AdventuresRail
                key={key}
                eyebrow={
                  typeof raw.eyebrow === 'string' && raw.eyebrow
                    ? raw.eyebrow
                    : def.eyebrow
                }
                heading={
                  typeof raw.heading === 'string' && raw.heading
                    ? raw.heading
                    : def.heading
                }
                intro={
                  typeof raw.intro === 'string' && raw.intro ? raw.intro : def.intro
                }
                items={items}
                light={settings?.theme === 'light'}
              />
            )
          }

          case 'holidayStylesFilter': {
            const def = getDefaultBlock('holidayStylesFilter')
            const selectedStyles = asObjects<HolidayStyle>(raw.holidayStyles)
            const styles =
              selectedStyles.length > 0
                ? selectedStyles.map(mapHolidayStyle)
                : data.holidayStyles
            const bespokeDoc = data.holidayStyles.find(
              (s) => s.slug === 'bespoke-itineraries',
            )
            const bespokeCard = bespokeDoc
              ? {
                  title: bespokeDoc.title,
                  text: bespokeDoc.shortLine || bespokeDoc.lead,
                  avail: def.bespokeCard.avail,
                  href: '/international-holidays/bespoke-itineraries',
                  image: bespokeDoc.heroImage,
                }
              : def.bespokeCard
            return (
              <HolidayStylesFilterBlock
                key={key}
                eyebrow={
                  typeof raw.eyebrow === 'string' && raw.eyebrow
                    ? raw.eyebrow
                    : def.eyebrow
                }
                heading={
                  typeof raw.heading === 'string' && raw.heading
                    ? raw.heading
                    : def.heading
                }
                intro={
                  typeof raw.intro === 'string' && raw.intro ? raw.intro : def.intro
                }
                linkLabel={
                  typeof raw.linkLabel === 'string' && raw.linkLabel
                    ? raw.linkLabel
                    : def.linkLabel
                }
                linkHref={
                  typeof raw.linkHref === 'string' && raw.linkHref
                    ? raw.linkHref
                    : def.linkHref
                }
                allLabel={
                  typeof raw.allLabel === 'string' && raw.allLabel
                    ? raw.allLabel
                    : def.allLabel
                }
                styles={styles}
                destinations={data.destinations}
                bespokeCard={bespokeCard}
              />
            )
          }

          case 'filmChapters': {
            const def = getDefaultBlock('filmChapters')
            const rawChapters = Array.isArray(raw.chapters) ? raw.chapters : []
            const chapters: FilmChapterItem[] =
              rawChapters.length > 0
                ? rawChapters.map((c: Record<string, unknown>, i: number) => {
                    const defChap = def.chapters[i % def.chapters.length]
                    return {
                      name: typeof c.name === 'string' && c.name ? c.name : defChap.name,
                      place: typeof c.place === 'string' && c.place ? c.place : defChap.place,
                      videoUrl:
                        (typeof c.videoUrl === 'string' && c.videoUrl) ||
                        mediaToUrl(asMedia(c.video)) ||
                        defChap.videoUrl,
                      fallbackVideoUrl: defChap.videoUrl,
                      posterImage:
                        c.posterImage &&
                        typeof c.posterImage === 'object' &&
                        'url' in c.posterImage
                          ? mediaToAsset(
                              asMedia(c.posterImage),
                              String(c.name || defChap.name),
                            )
                          : c.poster &&
                              typeof c.poster === 'object' &&
                              'url' in c.poster
                            ? mediaToAsset(
                                asMedia(c.poster),
                                String(c.name || defChap.name),
                              )
                            : defChap.posterImage,
                    }
                  })
                : def.chapters
            return (
              <FilmChaptersBlock
                key={key}
                anchorId={
                  settings?.anchorId ||
                  (typeof raw.anchorId === 'string' && raw.anchorId
                    ? raw.anchorId
                    : def.anchorId)
                }
                eyebrow={
                  typeof raw.eyebrow === 'string' && raw.eyebrow
                    ? raw.eyebrow
                    : def.eyebrow
                }
                heading={
                  typeof raw.heading === 'string' && raw.heading
                    ? raw.heading
                    : def.heading
                }
                intro={
                  typeof raw.intro === 'string' && raw.intro ? raw.intro : def.intro
                }
                chapters={chapters}
              />
            )
          }

          case 'statement': {
            const def = getDefaultBlock('statement')
            return (
              <StatementBlock
                key={key}
                eyebrow={
                  typeof raw.eyebrow === 'string' && raw.eyebrow
                    ? raw.eyebrow
                    : def.eyebrow
                }
                prefixText={
                  typeof raw.prefixText === 'string' ? raw.prefixText : def.prefixText
                }
                highlightedPhrase={
                  typeof raw.highlightedPhrase === 'string' && raw.highlightedPhrase
                    ? raw.highlightedPhrase
                    : def.highlightedPhrase
                }
                suffixText={
                  typeof raw.suffixText === 'string' ? raw.suffixText : def.suffixText
                }
              />
            )
          }

          case 'emiratesRail': {
            const def = getDefaultBlock('emiratesRail')
            const selectedEmirates = asObjects<Emirate>(raw.emirates)
            const emirates =
              selectedEmirates.length > 0
                ? selectedEmirates.map(mapEmirate)
                : data.emirates
            return (
              <EmiratesRailBlock
                key={key}
                eyebrow={
                  typeof raw.eyebrow === 'string' && raw.eyebrow
                    ? raw.eyebrow
                    : def.eyebrow
                }
                heading={
                  typeof raw.heading === 'string' && raw.heading
                    ? raw.heading
                    : def.heading
                }
                intro={
                  typeof raw.intro === 'string' && raw.intro ? raw.intro : def.intro
                }
                emirates={emirates}
              />
            )
          }

          case 'spinCompass': {
            const def = getDefaultBlock('spinCompass')
            return (
              <SpinCompassBlock
                key={key}
                eyebrow={
                  typeof raw.eyebrow === 'string' && raw.eyebrow
                    ? raw.eyebrow
                    : def.eyebrow
                }
                heading={
                  typeof raw.heading === 'string' && raw.heading
                    ? raw.heading
                    : def.heading
                }
                line={typeof raw.line === 'string' && raw.line ? raw.line : def.line}
                buttonLabel={
                  typeof raw.buttonLabel === 'string' && raw.buttonLabel
                    ? raw.buttonLabel
                    : def.buttonLabel
                }
                adventures={data.adventures}
              />
            )
          }

          case 'seasonCampaign': {
            const def = getDefaultBlock('seasonCampaign')
            const rawLinks = Array.isArray(raw.quickLinks) ? raw.quickLinks : []
            const quickLinks =
              rawLinks.length > 0
                ? rawLinks.map((l: Record<string, unknown>) => ({
                    label: String(l.label || ''),
                    href: String(l.href || '#'),
                  }))
                : def.quickLinks
            const bgImage =
              raw.backgroundImage &&
              typeof raw.backgroundImage === 'object' &&
              'url' in raw.backgroundImage
                ? mediaToAsset(
                    asMedia(raw.backgroundImage),
                    String(raw.headlinePrefix || def.headlinePrefix),
                  )
                : def.backgroundImage
            return (
              <SeasonCampaignBlock
                key={key}
                tag={typeof raw.tag === 'string' && raw.tag ? raw.tag : def.tag}
                headlinePrefix={
                  typeof raw.headlinePrefix === 'string' && raw.headlinePrefix
                    ? raw.headlinePrefix
                    : def.headlinePrefix
                }
                headlineHighlight={
                  typeof raw.headlineHighlight === 'string' && raw.headlineHighlight
                    ? raw.headlineHighlight
                    : def.headlineHighlight
                }
                text={typeof raw.text === 'string' && raw.text ? raw.text : def.text}
                quickLinks={quickLinks}
                buttonLabel={
                  typeof raw.buttonLabel === 'string' && raw.buttonLabel
                    ? raw.buttonLabel
                    : def.buttonLabel
                }
                quoteItem={
                  typeof raw.quoteItem === 'string' && raw.quoteItem
                    ? raw.quoteItem
                    : def.quoteItem
                }
                backgroundImage={bgImage}
                bridgeToDark={
                  typeof raw.bridgeToDark === 'boolean'
                    ? raw.bridgeToDark
                    : def.bridgeToDark
                }
              />
            )
          }

          case 'b2bAccordion': {
            const def = getDefaultBlock('b2bAccordion')
            const selectedServices = asObjects<B2BService>(raw.services)
            const services =
              selectedServices.length > 0
                ? selectedServices.map(mapB2BService)
                : data.b2bServices
            return (
              <B2BAccordionBlock
                key={key}
                eyebrow={
                  typeof raw.eyebrow === 'string' && raw.eyebrow
                    ? raw.eyebrow
                    : def.eyebrow
                }
                heading={
                  typeof raw.heading === 'string' && raw.heading
                    ? raw.heading
                    : def.heading
                }
                intro={
                  typeof raw.intro === 'string' && raw.intro ? raw.intro : def.intro
                }
                services={services}
              />
            )
          }

          case 'partnersStrip': {
            const def = getDefaultBlock('partnersStrip')
            const selectedPartners = asObjects<Partner>(raw.partners)
            const filterGroup = typeof raw.filterGroup === 'string' ? raw.filterGroup : 'homepage'
            const items =
              selectedPartners.length > 0
                ? selectedPartners.map((p) => {
                    const logoObj = typeof p.logo === 'object' && p.logo ? p.logo : null
                    return {
                      id: String(p.id),
                      label: p.name,
                      logoUrl: logoObj?.url || undefined,
                      logoAlt: logoObj?.alt || p.name,
                      website: p.website || undefined,
                    }
                  })
                : filterGroup && filterGroup !== 'homepage' && data.general?.partners
                  ? data.general.partners
                      .filter((p) => p.category === filterGroup)
                      .map((p) => ({
                        id: p.id,
                        label: p.name,
                        logoUrl: p.logo?.url || undefined,
                        logoAlt: p.logo?.alt || p.name,
                        website: p.website,
                      }))
                  : data.partners
            return (
              <PartnersStripBlock
                key={key}
                label={
                  typeof raw.label === 'string' && raw.label ? raw.label : def.label
                }
                heading={typeof raw.heading === 'string' && raw.heading ? raw.heading : undefined}
                items={items}
              />
            )
          }

          case 'momentsWall': {
            const def = getDefaultBlock('momentsWall')
            let topRow: MomentPhotoItem[] = def.topRow
            let bottomRow: MomentPhotoItem[] = def.bottomRow
            if (Array.isArray(raw.topRow) && Array.isArray(raw.bottomRow)) {
              topRow = raw.topRow as MomentPhotoItem[]
              bottomRow = raw.bottomRow as MomentPhotoItem[]
            } else if (Array.isArray(raw.photos) && raw.photos.length > 0) {
              const mapped: MomentPhotoItem[] = raw.photos.map(
                (p: Record<string, unknown>, i: number) => ({
                  image: mediaToAsset(
                    asMedia(p.image),
                    String(p.caption || `Travel moment ${i + 1}`),
                  ),
                  caption: String(p.caption || ''),
                }),
              )
              const half = Math.ceil(mapped.length / 2)
              topRow = mapped.slice(0, half)
              bottomRow = mapped.slice(half).length > 0 ? mapped.slice(half) : topRow
            }
            return (
              <MomentsWallBlock
                key={key}
                hashtag={
                  typeof raw.hashtag === 'string' && raw.hashtag
                    ? raw.hashtag
                    : def.hashtag
                }
                heading={
                  typeof raw.heading === 'string' && raw.heading
                    ? raw.heading
                    : def.heading
                }
                intro={
                  typeof raw.intro === 'string' && raw.intro ? raw.intro : def.intro
                }
                topRow={topRow}
                bottomRow={bottomRow}
              />
            )
          }

          case 'guidesGrid': {
            const def = getDefaultBlock('guidesGrid')
            const count =
              typeof raw.count === 'number' && raw.count > 0 ? raw.count : def.count
            return (
              <GuidesGridBlock
                key={key}
                eyebrow={
                  typeof raw.eyebrow === 'string' && raw.eyebrow
                    ? raw.eyebrow
                    : def.eyebrow
                }
                heading={
                  typeof raw.heading === 'string' && raw.heading
                    ? raw.heading
                    : def.heading
                }
                linkLabel={
                  typeof raw.linkLabel === 'string' && raw.linkLabel
                    ? raw.linkLabel
                    : def.linkLabel
                }
                linkHref={
                  typeof raw.linkHref === 'string' && raw.linkHref
                    ? raw.linkHref
                    : def.linkHref
                }
                guides={data.guides.slice(0, count)}
              />
            )
          }

          case 'contactRows': {
            const def = getDefaultBlock('contactRows')
            const rawRows = Array.isArray(raw.rows) ? raw.rows : []
            const rows =
              rawRows.length > 0
                ? rawRows.map((r: Record<string, unknown>) => ({
                    title: String(r.title || ''),
                    line: String(r.line || ''),
                    href: String(r.href || '/contact'),
                  }))
                : def.rows
            return (
              <ContactRowsBlock
                key={key}
                eyebrow={
                  typeof raw.eyebrow === 'string' && raw.eyebrow
                    ? raw.eyebrow
                    : def.eyebrow
                }
                headingPrefix={
                  typeof raw.headingPrefix === 'string' && raw.headingPrefix
                    ? raw.headingPrefix
                    : def.headingPrefix
                }
                headingHighlight={
                  typeof raw.headingHighlight === 'string' && raw.headingHighlight
                    ? raw.headingHighlight
                    : def.headingHighlight
                }
                rows={rows}
              />
            )
          }

          default: {
            if (data.general) {
              return (
                <GeneralBlockRenderer
                  key={key}
                  block={block as Record<string, unknown> & { blockType: string }}
                  data={data.general}
                />
              )
            }
            if (process.env.NODE_ENV === 'development') {
              console.warn('Unknown block type:', block.blockType)
            }
            return null
          }
        }
      })}
    </>
  )
}
