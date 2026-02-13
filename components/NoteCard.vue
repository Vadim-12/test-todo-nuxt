<script setup lang="ts">
import { useNotesStore } from '@/stores/notes.store';
import { navigateTo } from 'nuxt/app';
import { computed } from 'vue';
import { useConfirm } from '@/composables/use-confirm';

const props = defineProps<{ noteId: string }>();
const store = useNotesStore();

const { confirm } = useConfirm();

const note = computed(() => store.getById(props.noteId));

function open() {
	if (!note.value) return;
	navigateTo(`/notes/${note.value.id}`);
}

async function remove() {
	if (!note.value) return;

	const id = note.value.id;
	const title = note.value.title;

	const ok = await confirm({
		title: 'Удалить заметку?',
		message: `Заметка «${title}» будет удалена без возможности отката.`,
		okText: 'Удалить',
		cancelText: 'Отмена',
		danger: true,
	});

	if (!ok) return;
	store.deleteNote(id);
}
</script>

<template>
	<div v-if="note" class="card note" @click="open">
		<div class="row">
			<div
				style="
					font-weight: 700;
					overflow: hidden;
					text-overflow: ellipsis;
					white-space: nowrap;
				"
			>
				{{ note.title }}
			</div>
			<div class="space" />
			<UiButton secondary danger @click.stop.prevent="remove">Удалить</UiButton>
		</div>

		<div class="hr" />

		<TodoListPreview :todos="note.todos" />

		<div class="row" style="margin-top: 10px">
			<span class="badge"
				>Обновлено: {{ new Date(note.updatedAt).toLocaleString() }}</span
			>
			<div class="space" />
			<span class="badge"
				>{{ note.todos.filter((t) => t.completed).length }}/{{
					note.todos.length
				}}</span
			>
		</div>
	</div>
</template>

<style scoped lang="scss">
.note {
	cursor: pointer;
	transition:
		transform 0.12s ease,
		border-color 0.12s ease;
}
.note:hover {
	transform: translateY(-2px);
	border-color: rgba(124, 92, 255, 0.35);
}
</style>
