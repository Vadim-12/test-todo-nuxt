<template>
	<input
		class="inp"
		:value="modelValue"
		@input="
			$emit('update:modelValue', ($event.target as HTMLInputElement).value)
		"
		v-bind="$attrs"
	/>
</template>

<script setup lang="ts">
defineProps<{ modelValue: string }>();
defineEmits<{ (e: 'update:modelValue', v: string): void }>();
</script>

<style scoped lang="scss">
.inp {
	width: 100%;
	border: 1px solid var(--border);
	background: rgba(0, 0, 0, 0.18);
	color: var(--text);
	border-radius: 12px;
	padding: 10px 12px;
	outline: none;
}
.inp:focus {
	border-color: rgba(124, 92, 255, 0.55);
	box-shadow: 0 0 0 4px rgba(124, 92, 255, 0.15);
}
</style>
