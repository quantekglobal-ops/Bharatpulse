import { Component } from 'react'
import type { ReactNode } from 'react'
import { AppButton } from './AppButton'
import { EmptyState } from './EmptyState'

function PageError() {
  return (
    <EmptyState
      title="This page could not be loaded"
      message="Check your connection and try again."
      action={<AppButton onClick={() => window.location.reload()}>Reload</AppButton>}
    />
  )
}

/** Catches render and page-load failures so the rest of the app stays usable. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <PageError /> : this.props.children
  }
}
