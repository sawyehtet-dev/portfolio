import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Nav } from '../site/Nav';

const openMenu = async () => {
    const toggle = screen.getByRole('button', { name: 'Open navigation menu' });
    await userEvent.click(toggle);
    return toggle;
};

describe('Nav mobile menu', () => {
    it('moves focus into the panel and keeps Tab inside it', async () => {
        render(<Nav />);
        await openMenu();

        const panel = screen.getByRole('dialog', { name: 'Mobile navigation' });
        expect(panel).toContainElement(document.activeElement as HTMLElement);

        // The panel claims aria-modal; Tab used to walk out into the page behind
        // it. Cycling past the last item must wrap to the first.
        const items = Array.from(panel.querySelectorAll<HTMLElement>('a[href], button'));
        items[items.length - 1].focus();
        await userEvent.tab();
        expect(document.activeElement).toBe(items[0]);

        await userEvent.tab({ shift: true });
        expect(document.activeElement).toBe(items[items.length - 1]);
    });

    it('returns focus to the toggle when the panel closes', async () => {
        render(<Nav />);
        const toggle = await openMenu();

        await userEvent.keyboard('{Escape}');

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(document.activeElement).toBe(toggle);
    });
});
