<template>
	<button
		class="btn"
		:class="{ secondary, danger }"
		:type="type"
		:disabled="disabled"
		@click="onClick"
	>
		<slot />
	</button>
</template>

<script setup lang="ts">
const emit = defineEmits<{
	(e: 'click', ev: MouseEvent): void;
}>();

withDefaults(
	defineProps<{
		secondary?: boolean;
		danger?: boolean;
		type?: 'button' | 'submit' | 'reset';
		disabled?: boolean;
	}>(),
	{
		type: 'button',
		secondary: false,
		danger: false,
		disabled: false,
	},
);

function onClick(ev: MouseEvent) {
	if ((ev.currentTarget as HTMLButtonElement)?.disabled) {
		return;
	}
	emit('click', ev);
}
</script>

<style scoped lang="scss">
.btn {
	border: 1px solid var(--border);
	background: rgba(255, 255, 255, 0.06);
	color: var(--text);
	border-radius: 12px;
	padding: 10px 12px;
	cursor: pointer;
	transition:
		transform 0.12s ease,
		background 0.12s ease,
		border-color 0.12s ease;
	user-select: none;
}
.btn:hover {
	background: rgba(255, 255, 255, 0.08);
}
.btn:active {
	transform: translateY(1px);
}
.btn:disabled {
	opacity: 0.5;
	cursor: not-allowed;
}

.btn.secondary {
	background: transparent;
}
.btn.danger {
	border-color: rgba(255, 77, 77, 0.35);
}
.btn.danger:hover {
	background: rgba(255, 77, 77, 0.1);
}
</style>
