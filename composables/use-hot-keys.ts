import { onMounted, onBeforeUnmount } from 'vue';

type Handler = (e: KeyboardEvent) => void;

export function useHotkeys(handler: Handler) {
	onMounted(() => window.addEventListener('keydown', handler));
	onBeforeUnmount(() => window.removeEventListener('keydown', handler));
}
