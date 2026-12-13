import { AppButton } from '@/components/common/AppButton'
import { EmptyState } from '@/components/common/EmptyState'
import { ScrollControl } from '@/components/layout/ScrollControl'
import { routes } from '@/constants/routes'

export default function NotFoundPage() {
  return (
    <>
      {/* No title strip here, so it floats under the header. */}
      <ScrollControl />
      <EmptyState
        title="Page not found"
        message="This page does not exist or has moved."
        action={<AppButton to={routes.home}>Back to home</AppButton>}
      />
    </>
  )
}
