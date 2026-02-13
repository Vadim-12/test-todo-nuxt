import { watch, onMounted } from 'vue';
import { useNotesStore, type Note } from '@/stores/notes.store';

const KEY = 'notes-app:v1';

export function useLocalStorageSync() {
	const store = useNotesStore();

	onMounted(() => {
		try {
			const raw = localStorage.getItem(KEY);
			if (!raw) return;
			const parsed = JSON.parse(raw) as Note[];
			if (Array.isArray(parsed)) {
				store.notes = parsed;
			}
		} catch (e) {
			console.error(e);
		}
	});

	watch(
		() => store.notes,
		(val) => {
			try {
				localStorage.setItem(KEY, JSON.stringify(val));
			} catch (e) {
				console.log(e);
			}
		},
		{ deep: true },
	);
}
