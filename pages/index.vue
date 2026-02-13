<script setup lang="ts">
import { useNotesStore } from '@/stores/notes.store';
import { useLocalStorageSync } from '@/composables/use-local-storage-sync';
import { useHotkeys } from '@/composables/use-hot-keys';
import { ref } from 'vue';
import { navigateTo } from 'nuxt/app';

const store = useNotesStore();
useLocalStorageSync();

const newTitle = ref('');

function create() {
	const title = newTitle.value.trim();
	const id = store.createNote(title || 'Новая заметка');
	newTitle.value = '';
	navigateTo(`/notes/${id}`);
}

useHotkeys((e) => {
	const isMac = navigator.platform.toLowerCase().includes('mac');
	const ctrlOrCmd = isMac ? e.metaKey : e.ctrlKey;

	if (!ctrlOrCmd) return;

	// Undo: Cmd/Ctrl + Z
	if (e.key.toLowerCase() === 'z' && !e.shiftKey) {
		e.preventDefault();
		store.undo();
	}
	// Redo: Cmd/Ctrl + Shift + Z
	if (e.key.toLowerCase() === 'z' && e.shiftKey) {
		e.preventDefault();
		store.redo();
	}
});
</script>

<template>
	<div>
		<div class="row" style="margin-bottom: 10px">
			<h1 class="h1">Notes</h1>
			<div class="space" />
			<span class="badge">{{ store.notes.length }} шт.</span>
		</div>
		<p class="sub">Создай заметку → добавляй todo → Ctrl/Cmd+Z работает.</p>

		<div class="card" style="margin-bottom: 14px">
			<div class="row">
				<UiInput
					v-model="newTitle"
					placeholder="Название заметки…"
					@keydown.enter="create"
				/>
				<UiButton @click="create">Создать</UiButton>
			</div>
		</div>

		<div class="grid">
			<div
				v-if="store.notes.length === 0"
				class="card"
				style="grid-column: span 12"
			>
				Пока пусто. Самое время добавить первую заметку ✍️
			</div>

			<NoteCard
				v-for="n in store.notes"
				:key="n.id"
				:note-id="n.id"
				style="grid-column: span 6"
			/>
		</div>
	</div>
</template>

<style scoped>
@media (max-width: 820px) {
	.grid > * {
		grid-column: span 12 !important;
	}
}
</style>
