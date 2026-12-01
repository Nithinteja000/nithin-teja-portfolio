import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectsGallery } from '@/components/projects/ProjectsGallery';
import { SEED_PROJECTS } from '@/data/seed';

describe('ProjectsGallery', () => {
  it('renders all featured projects and filters by category', () => {
    render(<ProjectsGallery projects={SEED_PROJECTS} />);

    expect(screen.getAllByText('X Engine').length).toBeGreaterThan(0);
    expect(screen.getAllByText('SyncMusic').length).toBeGreaterThan(0);
    expect(screen.getAllByText('PropAI').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('tab', { name: 'AI' }));
    expect(screen.getAllByText('X Engine').length).toBeGreaterThan(0);
    expect(screen.queryByText('SyncMusic')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Experiments' }));
    expect(
      screen.getByText(/No projects published under/i)
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Reset filter to All/i })
    );
    expect(screen.getAllByText('SyncMusic').length).toBeGreaterThan(0);
  });
});
