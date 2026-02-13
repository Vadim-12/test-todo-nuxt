<script setup lang="ts">
import type { Todo } from '@/stores/notes.store';

defineProps<{ todos: Todo[] }>();

const MAX = 4;
</script>

<template>
	<div class="list">
		<div v-if="todos.length === 0" class="empty">Нет задач</div>

		<div v-for="t in todos.slice(0, MAX)" :key="t.id" class="item">
			<span class="dot" :class="{ done: t.completed }" />
			<span class="txt" :class="{ done: t.completed }">{{ t.text }}</span>
		</div>

		<div v-if="todos.length > MAX" class="more">
			+ ещё {{ todos.length - MAX }}
		</div>
	</div>
</template>

<style scoped lang="scss">
.list {
	display: grid;
	gap: 8px;
}
.empty {
	color: var(--muted);
	font-size: 14px;
}
.item {
	display: flex;
	gap: 10px;
	align-items: center;
}
.dot {
	width: 10px;
	height: 10px;
	border-radius: 999px;
	border: 1px solid var(--border);
	background: rgba(255, 255, 255, 0.06);
}
.dot.done {
	background: rgba(124, 92, 255, 0.8);
	border-color: rgba(124, 92, 255, 0.8);
}
.txt {
	color: var(--text);
	font-size: 14px;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.txt.done {
	color: var(--muted);
	text-decoration: line-through;
}
.more {
	color: var(--muted);
	font-size: 13px;
}
</style>
