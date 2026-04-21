'use client'

import { BookOpen } from 'lucide-react'

interface LoadingOverlayProps {
  isLoading: boolean
  message?: string
  progress?: Array<{
    label: string
    completed: boolean
  }>
}

export const LoadingOverlay = ({
  isLoading,
  message = 'Processing your book...',
  progress = [
    { label: 'Uploading files', completed: false },
    { label: 'Extracting content', completed: false },
    { label: 'Generating synthesis', completed: false },
  ],
}: LoadingOverlayProps) => {
  if (!isLoading) return null

  return (
    <div className="loading-wrapper">
      <div className="loading-shadow-wrapper bg-card">
        <div className="loading-shadow">
          <BookOpen className="loading-animation text-[var(--color-brand)] w-12 h-12" />
          <h2 className="loading-title">{message}</h2>
          {progress && progress.length > 0 && (
            <div className="loading-progress">
              {progress.map((item, idx) => (
                <div key={idx} className="loading-progress-item">
                  <span className="loading-progress-status"></span>
                  <span className="text-[var(--text-secondary)]">{item.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
