export type StatKey = 'categories' | 'priceItems' | 'imageAds' | 'visitors'

export interface DashboardStat {
  key: StatKey
  label: string
  value: number
  /** Change since yesterday, in percent. Leave out when there is nothing to compare. */
  changePercent?: number
}

export interface ActivityItem {
  id: string
  /** What happened, e.g. "Gold rates updated for Telangana". */
  message: string
  /** Who did it. */
  actor: string
  /** ISO time. */
  at: string
}

export interface DashboardSummary {
  stats: DashboardStat[]
  recentActivity: ActivityItem[]
  /** ISO time the figures were taken. */
  updatedAt: string
}
