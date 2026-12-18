import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the initial tasks and progress', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /make progress/i })).toBeInTheDocument()
    expect(screen.getByText('Review pull request')).toBeInTheDocument()
    expect(screen.getByText('Update documentation')).toBeInTheDocument()
    expect(screen.getByText('Prepare deployment')).toBeInTheDocument()
    expect(screen.getByText('1 / 3')).toBeInTheDocument()
  })

  it('adds a task from the form', () => {
    render(<App />)

    fireEvent.change(screen.getByRole('textbox', { name: 'New task' }), {
      target: { value: 'Write test coverage' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Add task' }))

    expect(screen.getByText('Write test coverage')).toBeInTheDocument()
    expect(screen.getByText('1 / 4')).toBeInTheDocument()
  })

  it('does not add an empty task', () => {
    render(<App />)

    fireEvent.change(screen.getByRole('textbox', { name: 'New task' }), {
      target: { value: '   ' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Add task' }))

    expect(screen.getByText('1 / 3')).toBeInTheDocument()
  })

  it('toggles a task and updates progress', () => {
    render(<App />)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Mark complete: Update documentation',
      }),
    )

    expect(screen.getByText('2 / 3')).toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: 'Mark incomplete: Update documentation',
      }),
    ).toBeInTheDocument()
  })
})
