import { describe, it, expect, beforeEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useNotesStore } from '@/stores/notes.store';

describe('notes.store', () => {
	beforeEach(() => {
		setActivePinia(createPinia());
		localStorage.clear();
	});

	it('undo/redo works for title change', () => {
		const store = useNotesStore();

		const id: string = store.createNote('A');
		const before = store.getById(id)!.title;

		store.updateNoteTitle(id, 'NEW');
		expect(store.getById(id)!.title).toBe('NEW');

		store.undo();
		expect(store.getById(id)!.title).toBe(before);

		store.redo();
		expect(store.getById(id)!.title).toBe('NEW');
	});

	it('deleteNote removes note', () => {
		const store = useNotesStore();

		const id: string = store.createNote('To delete');
		expect(store.getById(id)).toBeTruthy();

		store.deleteNote(id);
		expect(store.getById(id)).toBeUndefined();
	});

	it('addTodo adds todo and supports undo/redo', () => {
		const store = useNotesStore();

		const id: string = store.createNote('T');
		store.addTodo(id, 'task 1');

		expect(store.getById(id)!.todos.length).toBe(1);

		store.undo();
		expect(store.getById(id)!.todos.length).toBe(0);

		store.redo();
		expect(store.getById(id)!.todos.length).toBe(1);
	});

	it('toggleTodo toggles and supports undo/redo', () => {
		const store = useNotesStore();

		const id: string = store.createNote('T');
		store.addTodo(id, 'task');
		const todoId = store.getById(id)!.todos[0]!.id;

		store.toggleTodo(id, todoId);
		expect(store.getById(id)!.todos[0]!.completed).toBe(true);

		store.undo();
		expect(store.getById(id)!.todos[0]!.completed).toBe(false);

		store.redo();
		expect(store.getById(id)!.todos[0]!.completed).toBe(true);
	});

	it('deleteTodo removes and supports undo/redo', () => {
		const store = useNotesStore();

		const id: string = store.createNote('T');
		store.addTodo(id, 'task');
		const todoId = store.getById(id)!.todos[0]!.id;

		store.deleteTodo(id, todoId);
		expect(store.getById(id)!.todos.length).toBe(0);

		store.undo();
		expect(store.getById(id)!.todos.length).toBe(1);

		store.redo();
		expect(store.getById(id)!.todos.length).toBe(0);
	});
});
