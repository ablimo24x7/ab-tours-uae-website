import React from 'react'
import { AdventuresRail } from '@/components/AdventuresRail'
import {
  GeneralBlockRenderer,
  type GeneralBlockContextData,
} from '@/components/GeneralBlockRenderer'
import type {
  AdventureItem,
  B2BServiceItem,
  DayTripItem,
  DestinationItem,
  EmirateItem,
  GuideItem,
  HolidayStyleItem,
  HomepageBlock,
  PackageItem,
} from '@/content/types'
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
  partners: Array<{ id: string; label: string }>
  guides: GuideItem[]
  general?: GeneralBlockContextData
}

export type AnyBlock =
  | (HomepageBlock & { settings?: { hidden?: boolean; anchorId?: string } })
  | (Record<string, unknown> & {
      blockType: string
      settings?: { hidden?: boolean; anchorId?: string }
    })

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
        switch (block.blockType) {
          case 'heroSlider': {
            const b = block as Extract<HomepageBlock, { blockType: 'heroSlider' }>
            return (
              <HeroSliderBlock
                key={key}
                slides={b.slides}
                filmButtonLabel={b.filmButtonLabel}
                filmAnchorId={b.filmAnchorId}
              />
            )
          }
          case 'planBar': {
            const b = block as Extract<HomepageBlock, { blockType: 'planBar' }>
            return (
              <PlanBarBlock
                key={key}
                exploreLabel={b.exploreLabel}
                datesLabel={b.datesLabel}
                submitLabel={b.submitLabel}
                dateOptions={b.dateOptions}
                exploreGroups={b.exploreGroups}
              />
            )
          }
          case 'thingsToDo': {
            const b = block as Extract<HomepageBlock, { blockType: 'thingsToDo' }>
            return (
              <ThingsToDoBlock
                key={key}
                eyebrow={b.eyebrow}
                heading={b.heading}
                intro={b.intro}
                linkLabel={b.linkLabel}
                linkHref={b.linkHref}
                allLabel={b.allLabel}
                moods={b.moods}
                dayTrips={data.dayTrips}
              />
            )
          }
          case 'packagesStack': {
            const b = block as Extract<HomepageBlock, { blockType: 'packagesStack' }>
            return (
              <PackagesStackBlock
                key={key}
                eyebrow={b.eyebrow}
                heading={b.heading}
                intro={b.intro}
                linkLabel={b.linkLabel}
                linkHref={b.linkHref}
                packages={data.packages}
              />
            )
          }
          case 'adventuresRail': {
            const b = block as Extract<HomepageBlock, { blockType: 'adventuresRail' }>
            return (
              <AdventuresRail
                key={key}
                eyebrow={b.eyebrow}
                heading={b.heading}
                intro={b.intro}
                items={data.adventures}
              />
            )
          }
          case 'holidayStylesFilter': {
            const b = block as Extract<HomepageBlock, { blockType: 'holidayStylesFilter' }>
            return (
              <HolidayStylesFilterBlock
                key={key}
                eyebrow={b.eyebrow}
                heading={b.heading}
                intro={b.intro}
                linkLabel={b.linkLabel}
                linkHref={b.linkHref}
                allLabel={b.allLabel}
                styles={data.holidayStyles}
                destinations={data.destinations}
                bespokeCard={b.bespokeCard}
              />
            )
          }
          case 'filmChapters': {
            const b = block as Extract<HomepageBlock, { blockType: 'filmChapters' }>
            return (
              <FilmChaptersBlock
                key={key}
                anchorId={b.anchorId}
                eyebrow={b.eyebrow}
                heading={b.heading}
                intro={b.intro}
                chapters={b.chapters}
              />
            )
          }
          case 'statement': {
            const b = block as Extract<HomepageBlock, { blockType: 'statement' }>
            return (
              <StatementBlock
                key={key}
                eyebrow={b.eyebrow}
                prefixText={b.prefixText}
                highlightedPhrase={b.highlightedPhrase}
                suffixText={b.suffixText}
              />
            )
          }
          case 'emiratesRail': {
            const b = block as Extract<HomepageBlock, { blockType: 'emiratesRail' }>
            return (
              <EmiratesRailBlock
                key={key}
                eyebrow={b.eyebrow}
                heading={b.heading}
                intro={b.intro}
                emirates={data.emirates}
              />
            )
          }
          case 'spinCompass': {
            const b = block as Extract<HomepageBlock, { blockType: 'spinCompass' }>
            return (
              <SpinCompassBlock
                key={key}
                eyebrow={b.eyebrow}
                heading={b.heading}
                line={b.line}
                buttonLabel={b.buttonLabel}
                adventures={data.adventures}
              />
            )
          }
          case 'seasonCampaign': {
            const b = block as Extract<HomepageBlock, { blockType: 'seasonCampaign' }>
            return (
              <SeasonCampaignBlock
                key={key}
                tag={b.tag}
                headlinePrefix={b.headlinePrefix}
                headlineHighlight={b.headlineHighlight}
                text={b.text}
                quickLinks={b.quickLinks}
                buttonLabel={b.buttonLabel}
                quoteItem={b.quoteItem}
                backgroundImage={b.backgroundImage}
                bridgeToDark={b.bridgeToDark}
              />
            )
          }
          case 'b2bAccordion': {
            const b = block as Extract<HomepageBlock, { blockType: 'b2bAccordion' }>
            return (
              <B2BAccordionBlock
                key={key}
                eyebrow={b.eyebrow}
                heading={b.heading}
                intro={b.intro}
                services={data.b2bServices}
              />
            )
          }
          case 'partnersStrip': {
            const b = block as Extract<HomepageBlock, { blockType: 'partnersStrip' }>
            return (
              <PartnersStripBlock
                key={key}
                label={b.label}
                items={data.partners}
              />
            )
          }
          case 'momentsWall': {
            const b = block as Extract<HomepageBlock, { blockType: 'momentsWall' }>
            return (
              <MomentsWallBlock
                key={key}
                hashtag={b.hashtag}
                heading={b.heading}
                intro={b.intro}
                topRow={b.topRow}
                bottomRow={b.bottomRow}
              />
            )
          }
          case 'guidesGrid': {
            const b = block as Extract<HomepageBlock, { blockType: 'guidesGrid' }>
            return (
              <GuidesGridBlock
                key={key}
                eyebrow={b.eyebrow}
                heading={b.heading}
                linkLabel={b.linkLabel}
                linkHref={b.linkHref}
                guides={data.guides.slice(0, b.count)}
              />
            )
          }
          case 'contactRows': {
            const b = block as Extract<HomepageBlock, { blockType: 'contactRows' }>
            return (
              <ContactRowsBlock
                key={key}
                eyebrow={b.eyebrow}
                headingPrefix={b.headingPrefix}
                headingHighlight={b.headingHighlight}
                rows={b.rows}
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
