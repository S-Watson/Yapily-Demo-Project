import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import { AppLayout } from './AppLayout'

const renderLayoutAt = (path: string) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="*" element={<p>Page content</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('AppLayout', () => {
  it('shows the app title', () => {
    renderLayoutAt('/')

    expect(screen.getByText('Yapily Demo Project')).toBeTruthy()
  })

  it('renders the current page', () => {
    renderLayoutAt('/')

    expect(screen.getByText('Page content')).toBeTruthy()
  })

  it.each([
    ['Overview', '/'],
    ['Transactions', '/transactions'],
    ['Insights', '/insights'],
  ])('links %s to %s and marks it as current', (label, path) => {
    renderLayoutAt(path)

    const link = screen.getByText(label)
    expect(link).toHaveAttribute('href', path)
    expect(link).toHaveAttribute('aria-current', 'page')
  })
})
