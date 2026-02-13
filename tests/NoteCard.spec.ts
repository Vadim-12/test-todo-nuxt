import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { mount, flushPromises } from '@vue/test-utils';

import NoteCard from '@/components/NoteCard.vue';
import { useNotesStore } from '@/stores/notes.store';

// мок useConfirm
vi.mock('@/composables/use-confirm', () => {
	return {
		useConfirm: () => ({
			confirm: vi.fn().mockResolvedValue(true),
		}),
	};
});

describe('NoteCard', () => {
	beforeEach(() => {
		setActivePinia(createPinia());
		localStorage.clear();
	});

	it('click "Удалить" asks confirm and deletes note', async () => {
		const store = useNotesStore();
		const noteId: string = store.createNote('test');

		const wrapper = mount(NoteCard, {
			props: { noteId },
			global: {
				stubs: {
					UiButton: {
						props: ['secondary', 'danger'],
						template: `<button @click="$emit('click', $event)"><slot /></button>`,
					},
					TodoListPreview: true,
				},
			},
		});

		// жмём на кнопку "Удалить"
		const btn = wrapper.find('button');
		expect(btn.exists()).toBe(true);

		await btn.trigger('click');
		await flushPromises();

		expect(store.getById(noteId)).toBeUndefined();
	});
});
