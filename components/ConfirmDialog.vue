<script setup lang="ts">
const { state, accept, cancel } = useConfirm();

function onBackdrop(e: MouseEvent) {
	if (e.target === e.currentTarget) cancel();
}

function onKey(e: KeyboardEvent) {
	if (!state.value.isOpen) return;
	if (e.key === 'Escape') cancel();
}
onMounted(() => {
	console.log('confirm dialog mounted');
});
</script>

<template>
	<Teleport to="body">
		<div v-if="state.isOpen" class="cd-backdrop" @click="onBackdrop">
			<div class="cd-modal" tabindex="-1" @keydown="onKey">
				<div class="cd-title">{{ state.title }}</div>
				<div class="cd-message">{{ state.message }}</div>

				<div class="cd-actions">
					<UiButton secondary @click="cancel">{{ state.cancelText }}</UiButton>
					<UiButton :danger="state.danger" @click="accept">{{
						state.okText
					}}</UiButton>
				</div>
			</div>
		</div>
	</Teleport>
</template>

<style scoped lang="scss">
.cd-backdrop {
	position: fixed;
	inset: 0;
	background: rgba(0, 0, 0, 0.55);
	display: grid;
	place-items: center;
	z-index: 9999;
	padding: 20px;
}

.cd-modal {
	width: min(520px, 100%);
	border: 1px solid var(--border);
	background: rgba(20, 20, 26, 0.92);
	backdrop-filter: blur(10px);
	border-radius: 18px;
	padding: 16px;
	box-shadow: 0 20px 60px rgba(0, 0, 0, 0.45);
}

.cd-title {
	font-weight: 800;
	font-size: 16px;
	margin-bottom: 8px;
}

.cd-message {
	color: var(--muted);
	font-size: 14px;
	line-height: 1.4;
}

.cd-actions {
	display: flex;
	justify-content: flex-end;
	gap: 10px;
	margin-top: 14px;
}
</style>
