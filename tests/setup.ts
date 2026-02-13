import { vi } from 'vitest';
import { beforeEach } from 'vitest';

vi.mock('nuxt/app', () => ({
	navigateTo: vi.fn(),
}));

beforeEach(() => {
	localStorage.clear();
});
