import { render, screen, fireEvent } from '@testing-library/react';
import Login from './login';

// Mock firebase so the component renders without a real Firebase project
jest.mock('firebase', () => {
    const auth = {
        currentUser: undefined,
        signInWithEmailAndPassword: jest.fn(() => Promise.resolve()),
    };
    return {
        auth: () => auth,
    };
});

describe('Login character counts', () => {
    test('shows 0 characters initially for email and password', () => {
        render(<Login />);
        const counts = screen.getAllByText('0 characters');
        expect(counts).toHaveLength(2);
    });

    test('updates email character count as user types', () => {
        render(<Login />);
        const emailInput = screen.getByPlaceholderText('Enter email');
        fireEvent.change(emailInput, { target: { value: 'hello@test.com' } });
        expect(screen.getByText('14 characters')).toBeInTheDocument();
    });

    test('updates password character count as user types', () => {
        render(<Login />);
        const passwordInput = screen.getByPlaceholderText('Enter password');
        fireEvent.change(passwordInput, { target: { value: 'secret' } });
        expect(screen.getByText('6 characters')).toBeInTheDocument();
    });

    test('character count increments correctly with each keystroke', () => {
        render(<Login />);
        const emailInput = screen.getByPlaceholderText('Enter email');

        fireEvent.change(emailInput, { target: { value: 'a' } });
        expect(screen.getByText('1 characters')).toBeInTheDocument();

        fireEvent.change(emailInput, { target: { value: 'ab' } });
        expect(screen.getByText('2 characters')).toBeInTheDocument();

        fireEvent.change(emailInput, { target: { value: 'abc' } });
        expect(screen.getByText('3 characters')).toBeInTheDocument();
    });
});
