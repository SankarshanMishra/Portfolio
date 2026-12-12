import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import Projects from '../components/Projects.jsx';
import { api, ApiError } from '../api.js';

const projects = [
  { _id: '1', title: 'Web App', shortDescription: 'A web project', tags: ['Web'], stack: ['React'] },
  { _id: '2', title: 'Forecasting Study', shortDescription: 'An ML project', tags: ['ML/Research'], stack: ['Python'] },
  { _id: '3', title: 'Optimizer Benchmark', shortDescription: 'A systems project', tags: ['Systems', 'ML/Research'], stack: [] }
];

const renderProjects = () => render(<MemoryRouter><Projects /></MemoryRouter>);
const titles = () => screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
const filters = () => within(screen.getByRole('group', { name: /filter projects/i }));

describe('Projects section', () => {
  it('shows all projects by default, each linking to its detail page', async () => {
    vi.spyOn(api, 'getProjects').mockResolvedValue(projects);
    renderProjects();

    expect(await screen.findByText('Web App')).toBeInTheDocument();
    expect(titles()).toEqual(['Web App', 'Forecasting Study', 'Optimizer Benchmark']);
    expect(screen.getByRole('link', { name: 'Web App' })).toHaveAttribute('href', '/projects/1');
    expect(filters().getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('filters projects by tag', async () => {
    const user = userEvent.setup();
    vi.spyOn(api, 'getProjects').mockResolvedValue(projects);
    renderProjects();
    await screen.findByText('Web App');

    await user.click(filters().getByRole('button', { name: 'ML/Research' }));
    expect(titles()).toEqual(['Forecasting Study', 'Optimizer Benchmark']);
    expect(filters().getByRole('button', { name: 'ML/Research' })).toHaveAttribute('aria-pressed', 'true');

    await user.click(filters().getByRole('button', { name: 'Web' }));
    expect(titles()).toEqual(['Web App']);

    await user.click(filters().getByRole('button', { name: 'All' }));
    expect(titles()).toHaveLength(3);
  });

  it('shows a message when a filter has no matches', async () => {
    const user = userEvent.setup();
    vi.spyOn(api, 'getProjects').mockResolvedValue([projects[0]]);
    renderProjects();
    await screen.findByText('Web App');

    await user.click(filters().getByRole('button', { name: 'Systems' }));
    expect(screen.getByText(/no projects in this category/i)).toBeInTheDocument();
  });

  it('shows an error when projects fail to load', async () => {
    vi.spyOn(api, 'getProjects').mockRejectedValue(new ApiError('Could not reach the server.', 0));
    renderProjects();

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not reach the server.');
  });
});
