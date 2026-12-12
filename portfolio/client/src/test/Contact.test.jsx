import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Contact from '../components/Contact.jsx';
import { api, ApiError } from '../api.js';

const fill = async (user, values) => {
  for (const [label, value] of Object.entries(values)) {
    await user.type(screen.getByLabelText(label), value);
  }
};

const valid = {
  Name: 'Ada Lovelace',
  Email: 'ada@example.com',
  Subject: 'Hello',
  Message: 'I enjoyed reading about your projects.'
};

describe('Contact form', () => {
  it('shows an error for every empty field and does not submit', async () => {
    const user = userEvent.setup();
    const send = vi.spyOn(api, 'sendMessage');
    render(<Contact />);

    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Please enter your email.')).toBeInTheDocument();
    expect(screen.getByText('Please add a subject.')).toBeInTheDocument();
    expect(screen.getByText('Please write a message.')).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Name')).toHaveFocus();
    expect(send).not.toHaveBeenCalled();
  });

  it('rejects an invalid email address', async () => {
    const user = userEvent.setup();
    const send = vi.spyOn(api, 'sendMessage');
    render(<Contact />);

    await fill(user, { ...valid, Email: 'not-an-email' });
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
    expect(send).not.toHaveBeenCalled();
  });

  it('validates a field when the user leaves it', async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.click(screen.getByLabelText('Email'));
    await user.tab();

    expect(screen.getByText('Please enter your email.')).toBeInTheDocument();
  });

  it('submits valid input, shows success and clears the form', async () => {
    const user = userEvent.setup();
    const send = vi.spyOn(api, 'sendMessage').mockResolvedValue({ message: 'ok' });
    render(<Contact />);

    await fill(user, valid);
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(send).toHaveBeenCalledWith({
      name: valid.Name,
      email: valid.Email,
      subject: valid.Subject,
      message: valid.Message
    });
    expect(await screen.findByText(/your message has been sent/i)).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveValue('');
  });

  it('shows the server error and keeps the input when sending fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(api, 'sendMessage').mockRejectedValue(new ApiError('Could not reach the server.', 0));
    render(<Contact />);

    await fill(user, valid);
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not reach the server.');
    expect(screen.getByLabelText('Name')).toHaveValue(valid.Name);
  });
});
