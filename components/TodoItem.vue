<script setup lang="ts">
import { useNotesStore } from '@/stores/notes.store';
import { computed } from 'vue';

const props = defineProps<{ noteId: string; todoId: string }>();
const store = useNotesStore();

const { confirm } = useConfirm();

const todo = computed(() => {
	const note = store.getById(props.noteId);
	return note?.todos.find((t) => t.id === props.todoId);
});

function toggle() {
	store.toggleTodo(props.noteId, props.todoId);
}

async function remove() {
	if (!todo.value) return;

	const ok = await confirm({
		title: 'Удалить задачу?',
		message: `Задача «${todo.value.text}» будет удалена без возможности отката.`,
		okText: 'Удалить',
		cancelText: 'Отмена',
		danger: true,
	});

	if (!ok) return;
	store.deleteTodo(props.noteId, props.todoId);
}
</script>

<template>
	<div v-if="todo" class="todo">
		<label class="row" style="gap: 10px">
			<input type="checkbox" :checked="todo.completed" @change="toggle" />
			<span class="text" :class="{ done: todo.completed }">{{
				todo.text
			}}</span>
		</label>

		<div class="space" />

		<UiButton secondary danger @click.stop.prevent="remove">Удалить</UiButton>
	</div>
</template>

<style scoped lang="scss">
.todo {
	display: flex;
	align-items: center;
	gap: 10px;
	border: 1px solid var(--border);
	background: rgba(255, 255, 255, 0.04);
	border-radius: 14px;
	padding: 10px 12px;
	margin-bottom: 10px;
}
.text {
	font-size: 14px;
}
.text.done {
	color: var(--muted);
	text-decoration: line-through;
}
input[type='checkbox'] {
	width: 16px;
	height: 16px;
}
</style>
