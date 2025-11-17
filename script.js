
let notes = [];
let currentNoteId = null;


const createNoteBtn = document.getElementById('create-note-btn');
const notesList = document.getElementById('notes-list');
const noteEditor = document.getElementById('note-editor');
const emptyState = document.getElementById('empty-state');
const noteTitle = document.getElementById('note-title');
const noteContent = document.getElementById('note-content');
const saveNoteBtn = document.getElementById('save-note-btn');
const deleteNoteBtn = document.getElementById('delete-note-btn');
const clearAllBtn = document.getElementById('clear-all-btn');
const totalNotesSpan = document.getElementById('total-notes');


createNoteBtn.addEventListener('click', () => {
    const newNote = {
        id: Date.now(),
        title: 'Новая заметка',
        content: '',
        createdAt: new Date().toISOString()
    };
    
    notes.push(newNote);
    currentNoteId = newNote.id;
    
    renderNotesList();
    openNoteEditor(newNote);
    updateCounters();
});


function openNoteEditor(note) {
    noteTitle.value = note.title;
    noteContent.value = note.content;
    
    noteEditor.classList.remove('hidden');
    emptyState.classList.add('hidden');
}


function renderNotesList() {
    notesList.innerHTML = '';
    
    notes.forEach(note => {
        const noteElement = document.createElement('div');
        noteElement.classList.add('note-item');
        if(note.id === currentNoteId) noteElement.classList.add('active');
        
        noteElement.innerHTML = `
            <div class="note-title">${note.title || 'Без названия'}</div>
            <div class="delete-note" data-id="${note.id}">×</div>
        `;
        
        noteElement.addEventListener('click', () => {
            currentNoteId = note.id;
            openNoteEditor(note);
            renderNotesList(); 
        });
        
        notesList.appendChild(noteElement);
    });
    
   
    document.querySelectorAll('.delete-note').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteNote(parseInt(btn.dataset.id));
        });
    });
}


saveNoteBtn.addEventListener('click', () => {
    if(!currentNoteId) return;
    
    const noteIndex = notes.findIndex(note => note.id === currentNoteId);
    if(noteIndex !== -1) {
        notes[noteIndex].title = noteTitle.value;
        notes[noteIndex].content = noteContent.value;
        renderNotesList(); 
    }
});


function deleteNote(id) {
    notes = notes.filter(note => note.id !== id);
    
    if(currentNoteId === id) {
        currentNoteId = null;
        noteEditor.classList.add('hidden');
        emptyState.classList.remove('hidden');
    }
    
    renderNotesList();
    updateCounters();
}

deleteNoteBtn.addEventListener('click', () => {
    if(currentNoteId) deleteNote(currentNoteId);
});


function updateCounters() {
    totalNotesSpan.textContent = notes.length;
}


clearAllBtn.addEventListener('click', () => {
    if(confirm('Вы уверены, что хотите удалить все заметки?')) {
        notes = [];
        currentNoteId = null;
        noteEditor.classList.add('hidden');
        emptyState.classList.remove('hidden');
        renderNotesList();
        updateCounters();
    }
});


function initApp() {
    renderNotesList();
    updateCounters();
}


initApp();