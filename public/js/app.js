const noteModal = document.getElementById('note-modal');
const openNoteModalBtn = document.getElementById('open-note-modal');
const closeNoteModalBtn = document.getElementById('close-note-modal');
const noteForm = document.getElementById('note-form');
const modalTitle = document.getElementById('modal-title');
const titleInput = document.getElementById('title');
const contentInput = document.getElementById('content');
const saveNoteBtn = document.getElementById('save-note-button');

function closeNoteModal() {
	noteModal.hidden = true;
	noteForm.action = '/notes';
	noteForm.method = 'post';
	noteForm.dataset.mode = 'create';
	noteForm.reset();
	modalTitle.textContent = 'Create a new note';
	saveNoteBtn.textContent = 'Save note';
}

if (noteModal && openNoteModalBtn && closeNoteModalBtn) {
	openNoteModalBtn.addEventListener('click', () => {
		noteForm.action = '/notes';
		noteForm.method = 'post';
		noteForm.dataset.mode = 'create';
		modalTitle.textContent = 'Create a new note';
		saveNoteBtn.textContent = 'Save note';
		noteModal.hidden = false;
	});

	closeNoteModalBtn.addEventListener('click', () => {
		closeNoteModal();
	});

	noteModal.addEventListener('click', (event) => {
		if (event.target === noteModal) {
			closeNoteModal();
		}
	});
}

document.querySelectorAll('.edit-note-button').forEach((button) => {
	button.addEventListener('click', () => {
		noteForm.action = `/notes/${button.dataset.id}`;
		noteForm.dataset.mode = 'edit';
		titleInput.value = button.dataset.title;
		contentInput.value = button.dataset.content;
		modalTitle.textContent = 'Edit note';
		saveNoteBtn.textContent = 'Update note';
		noteModal.hidden = false;
	});
});

noteForm?.addEventListener('submit', async (event) => {
	if (noteForm.dataset.mode !== 'edit') {
		return;
	}

	event.preventDefault();
	const response = await fetch(noteForm.action, {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			title: titleInput.value,
			content: contentInput.value,
		}),
	});

	if (response.ok) {
		window.location.reload();
		return;
	}

	const result = await response.json();
	window.alert(result.error || 'Unable to update note.');
});

document.querySelectorAll('.delete-note-button').forEach((button) => {
	button.addEventListener('click', async () => {
		if (!window.confirm('Delete this note?')) {
			return;
		}

		const response = await fetch(`/notes/${button.dataset.id}`, { method: 'DELETE' });
		if (response.ok) {
			window.location.reload();
			return;
		}

		const result = await response.json();
		window.alert(result.error || 'Unable to delete note.');
	});
});
