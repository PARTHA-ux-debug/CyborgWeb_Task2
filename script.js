var titleInput = document.getElementById("title");
var contentInput = document.getElementById("content");
var addNoteBtn = document.getElementById("AddNote");

var notesContainer = document.getElementById("notesContainer");

var prevBtn = document.getElementById("prev");
var nextBtn = document.getElementById("next");

var notes = localStorage.getItem("notes");

if (notes) {
    notes = JSON.parse(notes);
} else {
    notes = [];
}

var currentPage = 1;
var notesPerPage = 5;

addNoteBtn.addEventListener("click", addNote);

function addNote() {

    var title = titleInput.value;
    var content = contentInput.value;

    if (content.trim() == "") {
        alert("Enter note content");
        return;
    }

    var note = {
        title: title,
        content: content,
        date: new Date().toLocaleString()
    };

    notes.push(note);

    localStorage.setItem("notes", JSON.stringify(notes));

    titleInput.value = "";
    contentInput.value = "";

    displayNotes();
}

function displayNotes() {

    notesContainer.innerHTML = "";

    if (notes.length == 0) {
        notesContainer.innerHTML =
            "<p class='text-center text-gray-500'>No notes available</p>";
        return;
    }

    var start = (currentPage - 1) * notesPerPage;
    var end = start + notesPerPage;

    var paginatedNotes = notes.slice(start, end);

    for (var i = 0; i < paginatedNotes.length; i++) {

        var note = paginatedNotes[i];

        var noteDiv = document.createElement("div");

        noteDiv.className =
            "border p-4 rounded-lg mb-3 bg-gray-50";

        noteDiv.innerHTML =
            "<h2 class='text-xl font-bold'>" +
            (note.title || "No Title") +
            "</h2>" +
            "<p class='mt-2'>" +
            note.content +
            "</p>" +
            "<small class='text-gray-500'>" +
            note.date +
            "</small>";

        notesContainer.appendChild(noteDiv);
    }
}

nextBtn.addEventListener("click", nextPage);

function nextPage() {

    if (currentPage * notesPerPage < notes.length) {
        currentPage = currentPage + 1;
        displayNotes();
    }
}

prevBtn.addEventListener("click", previousPage);

function previousPage() {

    if (currentPage > 1) {
        currentPage = currentPage - 1;
        displayNotes();
    }
}

displayNotes();