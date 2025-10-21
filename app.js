let notes= []
let editingNoteId = null

function openNoteDialog(noteId = null) {
    const dialog = document.getElementById("noteDialog");
    const titleInput = document.getElementById("noteTitle");
    const contentInput = document.getElementById("noteContent");

    if (noteId) {
        const noteToEdit = notes.find(note => note.id === noteId);
        editingNoteId = noteId;
        document.getElementById("dialogTitle").textContent = "Edit Note"
        titleInput.value = noteToEdit.title;
        contentInput.value = noteToEdit.content;
    }
    else {
        editingNoteId = null;
        document.getElementById("dialogTitle").textContent = "Add New Note"
        titleInput.value = "";
        contentInput.value = "";
    }

    dialog.showModal()
    titleInput.focus()
}

function closeNoteDialog() {
    document.getElementById("noteDialog").close();
}

function saveNote(event){
    event.preventDefault()

    const title = document.getElementById("noteTitle").value.trim();
    const content = document.getElementById("noteContent").value.trim();

    if(editingNoteId){
        const noteIndex = notes.findIndex(note => note.id === editingNoteId)
        notes[noteIndex] = {
            ...notes[noteIndex],
            title: title,
            content: content
        }

    }else{

        notes.unshift({
            id: generateId(),
            title: title,
            content: content
        })
    }

    saveNotes()
    renderNotes()
    closeNoteDialog()
}

function generateId(){
    return Date.now().toString()
}

function saveNotes(){
    localStorage.setItem("quickNotes", JSON.stringify(notes))
}

function loadNotes(){
    const savedNotes = localStorage.getItem("quickNotes")
    return savedNotes ? JSON.parse(savedNotes) : []
}

function deleteNote(id){
    notes = notes.filter(note => note.id !== id)
    saveNotes()
    renderNotes()
}

function renderNotes(){
    const notesContainer = document.getElementById("notesContainer")

    notesContainer.innerHTML = notes.map(note => `
        <div class="note-card">
            <h3 class="note-title">${note.title}</h3>
            <p class="note-content">${note.content}</p>
            <div class="note-actions">
                <button class="edit-btn" onclick="openNoteDialog('${note.id}')" title="Edit Note">✏️</button>
                <button class="delete-btn" onclick="deleteNote('${note.id}')" title="Delete Note">🗑️</button>
            </div>
        </div>
        `).join("")
        
}

function toggleTheme(){
   const isDark = document.body.classList.toggle("dark-theme")
   localStorage.setItem("theme", isDark ? "dark" : "light")
   document.getElementById("themeToggleBtn").textContent = isDark ? "☀️" : "🌙"
}

function applyStoredTheme(){
    if(localStorage.getItem("theme") === "dark"){
        document.body.classList.add("dark-theme")
        document.getElementById("themeToggleBtn").textContent = "☀️"
    }
}
document.addEventListener("DOMContentLoaded", function(){
    applyStoredTheme()
    notes = loadNotes()
    renderNotes()

    document.getElementById("noteForm").addEventListener("submit", saveNote)
    document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme)

    document.getElementById("noteDialog").addEventListener("click", function(event){
        if(event.target === this){
            closeNoteDialog()
        }
    })
})