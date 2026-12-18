import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

describe('App (Thinking in React)', () => {
  afterEach(cleanup);

  it('mostra todos os produtos e as duas categorias', () => {
    render(<App />);
    expect(screen.getByText('Apple')).toBeTruthy();
    expect(screen.getByText('Pumpkin')).toBeTruthy();
    expect(screen.getByText('Fruits')).toBeTruthy();
    expect(screen.getByText('Vegetables')).toBeTruthy();
  });

  it('filtra pelo texto digitado (sem diferenciar maiusculas)', async () => {
    render(<App />);
    await userEvent.type(screen.getByPlaceholderText('Search...'), 'PEAS');
    expect(screen.getByText('Peas')).toBeTruthy();
    expect(screen.queryByText('Apple')).toBeNull();
    // categoria sem produtos visiveis nao aparece
    expect(screen.queryByText('Fruits')).toBeNull();
  });

  it('esconde produtos sem estoque ao marcar o checkbox', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(screen.queryByText('Passionfruit')).toBeNull();
    expect(screen.queryByText('Pumpkin')).toBeNull();
    expect(screen.getByText('Apple')).toBeTruthy();
  });
});
