import type { AdType } from '@/constants/adPositions'
import type { RecordStatus } from './common'

/** An ad in the main app: an image ad (an uploaded banner) or a sponsored ad (a text card). */
export interface Ad {
  id: string
  type: AdType
  /** Sponsored: the card's title. Image: the ad's name in this list. */
  title: string
  /** Sponsored ads only. Empty for image ads. */
  badge: string
  subtitle: string
  /** Image ads only: the uploaded banner's address. Empty for sponsored ads. */
  image: string
  /** A simpler banner for phones. Empty when there is none. */
  mobileImage: string
  /** What the banner says, for screen readers. */
  alt: string
  /** Where the ad leads: a category, or else `url`. */
  categoryId: string | null
  url: string
  /** Keys of adPositions: where it appears. All of the ad's own kind. */
  positions: string[]
  /** First day it runs, as YYYY-MM-DD. */
  startDate: string
  /** Last day it runs, or null to run until switched off. */
  endDate: string | null
  status: RecordStatus
  /** Times people have tapped it in the app. Counted by the API; read only here. */
  clicks: number
  /** ISO times. */
  createdAt: string
  updatedAt: string
}

/** What the Add and Edit forms send. */
export type AdInput = Omit<Ad, 'id' | 'clicks' | 'createdAt' | 'updatedAt'>

/** Where an ad stands today. */
export type AdSchedule = 'scheduled' | 'running' | 'ended'
