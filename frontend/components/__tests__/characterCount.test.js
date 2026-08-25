/**
 * Character count tests for frontend React Native components.
 *
 * These tests use @testing-library/react-native.
 * Run with: jest  (after adding @testing-library/react-native to devDependencies)
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';

// ─── Mocks ────────────────────────────────────────────────────────────────────

jest.mock('firebase', () => ({
    auth: () => ({ currentUser: { uid: 'test-uid' } }),
    firestore: () => ({
        collection: () => ({
            doc: () => ({
                collection: () => ({
                    orderBy: () => ({ get: jest.fn(() => Promise.resolve({ docs: [] })) }),
                }),
                get: jest.fn(() => Promise.resolve({ data: () => ({}) })),
                update: jest.fn(() => Promise.resolve()),
            }),
            where: () => ({ get: jest.fn(() => Promise.resolve({ exist: false })) }),
        }),
    }),
}));

jest.mock('react-redux', () => ({
    connect: () => (Component) => Component,
}));

jest.mock('redux', () => ({
    bindActionCreators: () => ({}),
}));

jest.mock('@expo/vector-icons', () => ({
    Feather: 'Feather',
    FontAwesome5: 'FontAwesome5',
}));

jest.mock('expo-image-picker', () => ({}));
jest.mock('expo-updates', () => ({}));

// ─── Login ────────────────────────────────────────────────────────────────────

import Login from '../components/auth/Login';

describe('Login – character counts', () => {
    const navigationMock = { navigate: jest.fn() };

    test('shows 0 characters initially for both fields', () => {
        const { getAllByText } = render(<Login navigation={navigationMock} />);
        expect(getAllByText('0 characters')).toHaveLength(2);
    });

    test('email character count updates live', () => {
        const { getByPlaceholderText, getByText } = render(<Login navigation={navigationMock} />);
        fireEvent.changeText(getByPlaceholderText('email'), 'user@example.com');
        expect(getByText('16 characters')).toBeTruthy();
    });

    test('password character count updates live', () => {
        const { getByPlaceholderText, getByText } = render(<Login navigation={navigationMock} />);
        fireEvent.changeText(getByPlaceholderText('password'), 'mypassword');
        expect(getByText('10 characters')).toBeTruthy();
    });
});

// ─── Register ─────────────────────────────────────────────────────────────────

import Register from '../components/auth/Register';

jest.mock('react-native-paper', () => ({
    Snackbar: 'Snackbar',
}));

describe('Register – character counts', () => {
    const navigationMock = { navigate: jest.fn() };

    test('shows 0 characters initially for all four fields', () => {
        const { getAllByText } = render(<Register navigation={navigationMock} />);
        expect(getAllByText('0 characters')).toHaveLength(4);
    });

    test('username character count updates live', () => {
        const { getByPlaceholderText, getByText } = render(<Register navigation={navigationMock} />);
        fireEvent.changeText(getByPlaceholderText('Username'), 'johndoe');
        expect(getByText('7 characters')).toBeTruthy();
    });

    test('name character count updates live', () => {
        const { getByPlaceholderText, getByText } = render(<Register navigation={navigationMock} />);
        fireEvent.changeText(getByPlaceholderText('name'), 'John Doe');
        expect(getByText('8 characters')).toBeTruthy();
    });
});

// ─── Profile Edit ─────────────────────────────────────────────────────────────

import Edit from '../components/main/profile/Edit';

describe('Edit profile – character counts', () => {
    const navigationMock = { setOptions: jest.fn(), goBack: jest.fn() };
    const currentUser = { name: 'Alice', image: 'default', description: '' };

    test('name character count reflects initial value', () => {
        const { getByText } = render(
            <Edit navigation={navigationMock} currentUser={currentUser} />
        );
        // "Alice" = 5 characters
        expect(getByText('5 characters')).toBeTruthy();
    });

    test('description character count updates live', () => {
        const { getByPlaceholderText, getByText } = render(
            <Edit navigation={navigationMock} currentUser={currentUser} />
        );
        fireEvent.changeText(getByPlaceholderText('Description'), 'Hello world');
        expect(getByText('11 characters')).toBeTruthy();
    });
});

// ─── Search ───────────────────────────────────────────────────────────────────

import Search from '../components/main/profile/Search';

describe('Search – character count', () => {
    test('shows 0 characters initially', () => {
        const { getByText } = render(<Search queryUsersByUsername={jest.fn(() => Promise.resolve([]))} />);
        expect(getByText('0 characters')).toBeTruthy();
    });

    test('character count updates as user types', () => {
        const { getByPlaceholderText, getByText } = render(
            <Search queryUsersByUsername={jest.fn(() => Promise.resolve([]))} />
        );
        fireEvent.changeText(getByPlaceholderText('Type Here...'), 'react');
        expect(getByText('5 characters')).toBeTruthy();
    });
});
