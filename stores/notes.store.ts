import { defineStore } from 'pinia';

export type Todo = {
	id: string;
	text: string;
	completed: boolean;
};

export type Note = {
	id: string;
	title: string;
	todos: Todo[];
	createdAt: number;
	updatedAt: number;
};

type State = {
	notes: Note[];
	history: Note[][];
	future: Note[][];
};

function uid(): string {
	return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

function clone<T>(v: T): T {
	return JSON.parse(JSON.stringify(v)) as T;
}

export const useNotesStore = defineStore('notes', {
	state: (): State => ({
		notes: [],
		history: [],
		future: [],
	}),

	getters: {
		getById: (s) => (id: string) => s.notes.find((n) => n.id === id),
	},

	actions: {
		// history snapshot — вызывать перед любым изменением notes
		pushHistory() {
			this.history.push(clone(this.notes));
			this.future = [];
			// можно ограничить размер истории (например 50)
			if (this.history.length > 50) this.history.shift();
		},

		undo() {
			if (this.history.length === 0) return;
			this.future.push(clone(this.notes));
			const prev = this.history.pop();
			if (prev) this.notes = prev;
		},

		redo() {
			if (this.future.length === 0) return;
			this.history.push(clone(this.notes));
			const next = this.future.pop();
			if (next) this.notes = next;
		},

		createNote(title = 'Новая заметка') {
			this.pushHistory();
			const now = Date.now();
			const note: Note = {
				id: uid(),
				title,
				todos: [],
				createdAt: now,
				updatedAt: now,
			};
			this.notes.unshift(note);
			return note.id;
		},

		deleteNote(id: string) {
			this.pushHistory();
			this.notes = this.notes.filter((n) => n.id !== id);
		},

		updateNoteTitle(id: string, title: string) {
			this.pushHistory();
			const note = this.notes.find((n) => n.id === id);
			if (!note) return;
			note.title = title.trim() || note.title;
			note.updatedAt = Date.now();
		},

		addTodo(noteId: string, text: string) {
			const value = text.trim();
			if (!value) return;
			this.pushHistory();
			const note = this.notes.find((n) => n.id === noteId);
			if (!note) return;
			note.todos.push({ id: uid(), text: value, completed: false });
			note.updatedAt = Date.now();
		},

		toggleTodo(noteId: string, todoId: string) {
			this.pushHistory();
			const note = this.notes.find((n) => n.id === noteId);
			if (!note) return;
			const todo = note.todos.find((t) => t.id === todoId);
			if (!todo) return;
			todo.completed = !todo.completed;
			note.updatedAt = Date.now();
		},

		deleteTodo(noteId: string, todoId: string) {
			this.pushHistory();
			const note = this.notes.find((n) => n.id === noteId);
			if (!note) return;
			note.todos = note.todos.filter((t) => t.id !== todoId);
			note.updatedAt = Date.now();
		},
	},
});
