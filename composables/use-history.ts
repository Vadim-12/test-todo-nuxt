import { useNotesStore } from '@/stores/notes.store';

export function useHistory() {
	const store = useNotesStore();

	return {
		undo: () => store.undo(),
		redo: () => store.redo(),
		canUndo: () => store.history.length > 0,
		canRedo: () => store.future.length > 0,
	};
}
