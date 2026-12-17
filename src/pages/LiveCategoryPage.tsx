import { useParams } from 'react-router-dom'
import { PageContainer } from '@/components/layout/PageContainer'
import { categories } from '@/features/user/categories'
import { AdSlot } from '@/features/user/components/AdSlot'
import { CategoryFeed } from '@/features/user/components/CategoryFeed'
import { DataGate } from '@/features/user/components/DataGate'
import NotFoundPage from './NotFoundPage'

/** Live Data of the category in the URL. */
export default function LiveCategoryPage() {
  const { category: slug } = useParams()
  const category = categories.find((item) => item.slug === slug)
  if (!category) return <NotFoundPage />
  return (
    <PageContainer disableGutters>
      <AdSlot position="category-feed-strip" />
      <DataGate>
        {/* The key clears the filter when another category opens. */}
        {(rows) => <CategoryFeed key={category.slug} category={category} rows={rows[category.slug]} />}
      </DataGate>
    </PageContainer>
  )
}
