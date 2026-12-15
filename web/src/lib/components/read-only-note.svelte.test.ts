import { render } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { logbook } from '#lib/logbook.svelte.js';
import ReadOnlyNote from './read-only-note.svelte';

const ann = 'ann@example.com';

function note(gym: 'none' | 'ro' | 'rw') {
	logbook.me = { sub: 'u1', email: null, shared_with_you: [{ owner: ann, gym, vitals: 'none' }] };
	logbook.owner = ann;
	return render(ReadOnlyNote, { domain: 'gym' }).container.textContent?.trim();
}

describe('ReadOnlyNote', () => {
	afterEach(() => {
		logbook.me = null;
		logbook.owner = null;
	});

	it('says read-only for a read-only share', () =>
		expect(note('ro')).toBe(`${ann} shares this logbook with you read-only.`));

	it('says not shared, not read-only, for a domain that is not shared', () =>
		expect(note('none')).toBe(`${ann} doesn't share their gym logbook with you.`));

	it('says nothing when you may write, or on your own logbook', () => {
		expect(note('rw')).toBe('');
		logbook.owner = null;
		expect(render(ReadOnlyNote, { domain: 'vitals' }).container.textContent?.trim()).toBe('');
	});
});
