<script setup lang="ts">
import { useNotesStore } from '@/stores/notes.store';
import { useLocalStorageSync } from '@/composables/use-local-storage-sync';
import { useHotkeys } from '@/composables/use-hot-keys';
import { useRoute, onBeforeRouteLeave } from 'vue-router';
import { computed, ref, watchEffect, onMounted, onBeforeUnmount } from 'vue';
import { navigateTo } from 'nuxt/app';

useLocalStorageSync();
const store = useNotesStore();

const { confirm } = useConfirm();

const route = useRoute();
const id = computed(() => String(route.params.id || ''));

const note = computed(() => store.getById(id.value));

const title = ref('');
const newTodo = ref('');
const allowNavigation = ref(false);

// “Оригинальный” заголовок заметки на текущий момент
const originalTitle = computed(() => note.value?.title ?? '');

// Заполняем input заголовка при смене заметки/данных
watchEffect(() => {
	title.value = originalTitle.value;
});

// dirty = пользователь изменил поле, но ещё не нажал “Сохранить”
const isDirty = computed(() => {
	return !!note.value && title.value.trim() !== originalTitle.value.trim();
});

// универсальный guard: если dirty — спросить
async function confirmLeaveIfDirty(): Promise<boolean> {
	if (!isDirty.value) return true;

	const ok = await confirm({
		title: 'Есть несохранённые изменения',
		message: 'Заголовок изменён, но не сохранён. Уйти без сохранения?',
		okText: 'Уйти',
		cancelText: 'Остаться',
		danger: true,
	});

	return ok;
}

// кнопка “Назад”
async function back() {
	const ok = await confirmLeaveIfDirty();
	if (!ok) return;

	allowNavigation.value = true;
	navigateTo('/');
}

function saveTitle() {
	if (!note.value) return;
	store.updateNoteTitle(note.value.id, title.value);
	// после сохранения dirty сам станет false, потому что originalTitle обновится из store
}

function addTodo() {
	if (!note.value) return;
	if (!newTodo.value.trim()) return;
	store.addTodo(note.value.id, newTodo.value);
	newTodo.value = '';
}

// 1) защита при переходе на другой роут (клик по ссылке, navigateTo и т.п.)
onBeforeRouteLeave(async () => {
	if (allowNavigation.value) {
		allowNavigation.value = false;
		return true;
	}
	const ok = await confirmLeaveIfDirty();
	return ok; // true = можно уходить, false = остаёмся
});

// 2) защита при закрытии вкладки/обновлении страницы
function onBeforeUnload(e: BeforeUnloadEvent) {
	if (!isDirty.value) return;
	e.preventDefault();
	e.returnValue = ''; // нужно для Chrome/Safari/Firefox
}

onMounted(() => window.addEventListener('beforeunload', onBeforeUnload));
onBeforeUnmount(() =>
	window.removeEventListener('beforeunload', onBeforeUnload),
);

// hotkeys undo/redo
useHotkeys((e) => {
	const isMac = navigator.platform.toLowerCase().includes('mac');
	const ctrlOrCmd = isMac ? e.metaKey : e.ctrlKey;
	if (!ctrlOrCmd) return;

	if (e.key.toLowerCase() === 'z' && !e.shiftKey) {
		e.preventDefault();
		store.undo();
	}
	if (e.key.toLowerCase() === 'z' && e.shiftKey) {
		e.preventDefault();
		store.redo();
	}
});
</script>

<template>
	<div>
		{{ isDirty }}
		<div class="row" style="margin-bottom: 10px">
			<UiButton secondary @click="back">← Назад</UiButton>
			<div class="space" />
			<span class="badge">Ctrl/Cmd+Z / Shift+Z</span>
		</div>

		<div v-if="!note" class="card">Заметка не найдена.</div>

		<div v-else class="card">
			<div class="row" style="margin-bottom: 12px">
				<UiInput v-model="title" placeholder="Заголовок…" />
				<UiButton :disabled="!isDirty" @click="saveTitle">Сохранить</UiButton>
			</div>

			<div class="hr" />

			<div class="row" style="margin-bottom: 10px">
				<UiInput
					v-model="newTodo"
					placeholder="Новая задача…"
					@keydown.enter="addTodo"
				/>
				<UiButton @click="addTodo">Добавить</UiButton>
			</div>

			<TodoItem
				v-for="t in note.todos"
				:key="t.id"
				:note-id="note.id"
				:todo-id="t.id"
			/>
		</div>
	</div>
</template>
