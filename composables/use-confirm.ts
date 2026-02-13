type ConfirmOptions = {
	title?: string;
	message?: string;
	okText?: string;
	cancelText?: string;
	danger?: boolean;
};

type ConfirmState = {
	isOpen: boolean;
	title: string;
	message: string;
	okText: string;
	cancelText: string;
	danger: boolean;
	resolve?: (v: boolean) => void;
};

export function useConfirm() {
	const state = useState<ConfirmState>('ui-confirm', () => ({
		isOpen: false,
		title: 'Подтверждение',
		message: 'Вы уверены?',
		okText: 'ОК',
		cancelText: 'Отмена',
		danger: false,
		resolve: undefined,
	}));

	function confirm(opts: ConfirmOptions = {}) {
		return new Promise<boolean>((resolve) => {
			state.value.isOpen = true;
			state.value.title = opts.title ?? 'Подтверждение';
			state.value.message = opts.message ?? 'Вы уверены?';
			state.value.okText = opts.okText ?? 'ОК';
			state.value.cancelText = opts.cancelText ?? 'Отмена';
			state.value.danger = !!opts.danger;
			state.value.resolve = resolve;
		});
	}

	function accept() {
		state.value.isOpen = false;
		state.value.resolve?.(true);
		state.value.resolve = undefined;
	}

	function cancel() {
		state.value.isOpen = false;
		state.value.resolve?.(false);
		state.value.resolve = undefined;
	}

	return { state, confirm, accept, cancel };
}
