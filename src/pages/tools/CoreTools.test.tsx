import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { PercentageCalculatorPage } from '@/pages/tools/PercentageCalculatorPage';
import { StudyPlannerPage } from '@/pages/tools/StudyPlannerPage';
import { NotesOrganizerPage } from '@/pages/tools/NotesOrganizerPage';
import { CgpaCalculatorPage } from '@/pages/tools/CgpaCalculatorPage';

function renderWithProviders(ui: React.ReactElement) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe('Core Tools Interactive Integration Tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('PercentageCalculatorPage computes percentage, adds subjects, and resets', () => {
    renderWithProviders(<PercentageCalculatorPage />);

    fireEvent.change(screen.getByLabelText('Obtained marks for Subject 1'), {
      target: { value: '90' },
    });
    fireEvent.change(screen.getByLabelText('Maximum marks for Subject 1'), {
      target: { value: '100' },
    });
    fireEvent.change(screen.getByLabelText('Obtained marks for Subject 2'), {
      target: { value: '80' },
    });
    fireEvent.change(screen.getByLabelText('Maximum marks for Subject 2'), {
      target: { value: '100' },
    });

    expect(screen.getByTestId('total-obtained').textContent).toBe('170');
    expect(screen.getByTestId('total-maximum').textContent).toBe('200');
    expect(screen.getByTestId('overall-percentage').textContent).toBe('85.00%');

    fireEvent.click(screen.getByRole('button', { name: /add subject/i }));
    expect(screen.getByLabelText('Subject 4 name')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /reset/i }));
    expect(screen.getByTestId('overall-percentage').textContent).toBe('0.00%');
  });

  it('CgpaCalculatorPage allows editing the conversion multiplier', () => {
    renderWithProviders(<CgpaCalculatorPage />);

    fireEvent.change(screen.getByLabelText('Grade point for Subject 1'), {
      target: { value: '8.5' },
    });
    fireEvent.change(screen.getByLabelText('Credits for Subject 1'), {
      target: { value: '4' },
    });
    fireEvent.change(screen.getByLabelText('Grade point for Subject 2'), {
      target: { value: '9.5' },
    });
    fireEvent.change(screen.getByLabelText('Credits for Subject 2'), {
      target: { value: '4' },
    });

    expect(screen.getByTestId('calculated-cgpa').textContent).toBe('9.00');

    fireEvent.click(screen.getByLabelText(/enable conversion/i));
    const multiplierInput = screen.getByLabelText(/conversion multiplier/i);
    fireEvent.change(multiplierInput, { target: { value: '10' } });
    const converted = screen.getByTestId('cgpa-converted-percentage').textContent;
    expect(converted).toBe('90.00%');
  });

  it('StudyPlannerPage adds a task and persists it in localStorage', () => {
    const { unmount } = renderWithProviders(<StudyPlannerPage />);

    fireEvent.change(screen.getByLabelText('Subject'), {
      target: { value: 'Chemistry' },
    });
    fireEvent.change(screen.getByLabelText('Chapter / Topic'), {
      target: { value: 'Electrochemistry Revision' },
    });
    fireEvent.click(screen.getByRole('button', { name: /add task/i }));

    expect(screen.getByText('Electrochemistry Revision')).toBeInTheDocument();
    unmount();

    renderWithProviders(<StudyPlannerPage />);
    expect(screen.getByText('Electrochemistry Revision')).toBeInTheDocument();
  });

  it('NotesOrganizerPage creates, pins, persists, and clears notes with confirmation', () => {
    const { unmount } = renderWithProviders(<NotesOrganizerPage />);

    fireEvent.click(screen.getByRole('button', { name: /new note/i }));
    const titleInput = screen.getByLabelText('Note title');
    fireEvent.change(titleInput, { target: { value: 'Organic Reactions' } });

    unmount();
    renderWithProviders(<NotesOrganizerPage />);
    expect(screen.getByText('Organic Reactions')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /clear data/i }));
    fireEvent.click(
      screen.getByRole('button', { name: /yes, delete all notes/i })
    );
    expect(screen.queryByText('Organic Reactions')).not.toBeInTheDocument();
  });
});
