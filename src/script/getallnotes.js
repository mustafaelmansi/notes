const notesList = document.getElementById("notesList");
let Token = localStorage.getItem("userToken");
let AddNote = document.querySelector(".AddNote");
let updateBtn = document.querySelector(".updateBtn");
const getagain = document.querySelector(".getagain");
let showmore = document.getElementById("showmore");
let currentId;
let previous = 50;
let allNotes = [];
let sliceNotes = [];

async function getAllNotes() {
    let res = await fetch("https://note-sigma-black.vercel.app/api/v1/notes/allNotes");
    let data = await res.json();
    allNotes = data.notes;
    sliceNotes = allNotes.slice(0, previous);
    displayNotes(sliceNotes);
    showmore.classList.remove("hidden");
    getagain.classList.add("hidden");
}

showmore.addEventListener("click", function() {
    previous += 50;
    sliceNotes = allNotes.slice(0, previous);
    displayNotes(sliceNotes);
});

function displayNotes(notes) {
    notesList.innerHTML = notes.map(note => {
        return `
        <div class="p-6 bg-white rounded-xl shadow-md border border-green-100 flex flex-col items-center text-center">
            <div class="mb-4">
                <span class="text-xs font-bold text-green-600 uppercase tracking-wider">Title</span>
                <h3 class="text-xl font-bold text-gray-800">${note.title}</h3>
            </div>
            <div class="mb-6">
                <span class="text-xs font-bold text-green-600 uppercase tracking-wider">Content</span>
                <p class="text-gray-600 leading-relaxed">${note.content}</p>
            </div>
        </div>
        `;
    }).join('');
}

function displayUserNotes(notes) {
    notesList.innerHTML = notes.map(note => {
        return `
        <div class="p-6 bg-white rounded-xl shadow-md border border-green-100 flex flex-col items-center text-center">
            <div class="mb-4">
                <span class="text-xs font-bold text-green-600 uppercase tracking-wider">Title</span>
                <h3 class="text-xl font-bold text-gray-800">${note.title}</h3>
            </div>
            <div class="mb-6">
                <span class="text-xs font-bold text-green-600 uppercase tracking-wider">Content</span>
                <p class="text-gray-600 leading-relaxed">${note.content}</p>
            </div>
            <div class="flex justify-center space-x-4 w-full pt-4 border-t border-gray-100">
                <button onclick="prepareUpdate('${note._id}', '${note.title}', '${note.content}')" class=" text-yellow-600">✏️ Edit</button>
                <button onclick="deleteNote('${note._id}')" class="text-red-600 hover:scale-110 transition-transform">🗑️ Delete</button>
            </div>
        </div>
        `;
    }).join('');
}

function prepareUpdate(id, title, content) {
    NoteTitle.value = title;
    NoteContent.value = content;
    currentId = id;
    AddNote.classList.add("hidden");
    updateBtn.classList.remove("hidden");
}

async function deleteNote(id) {
    try {
        let res = await fetch(`https://note-sigma-black.vercel.app/api/v1/notes/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "token": `3b8ny__${Token}`
            }
        });
        let result = await res.json();
        if (result.msg === "done") {
            NoteTitle.value = "";
            NoteContent.value = "";
            AddNote.classList.remove("hidden");
            updateBtn.classList.add("hidden");
            getUserNotes();
        }
    } catch (err) {
        console.error(err);
    }
}

updateBtn.addEventListener("click", async function() {
    try {
        const updatedData = {
            title: NoteTitle.value,
            content: NoteContent.value
        };
        let res = await fetch(`https://note-sigma-black.vercel.app/api/v1/notes/${currentId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "token": `3b8ny__${Token}`
            },
            body: JSON.stringify(updatedData)
        });
        let result = await res.json();
        if (result.msg === "done") {
            NoteTitle.value = "";
            NoteContent.value = "";
            AddNote.classList.remove("hidden");
            updateBtn.classList.add("hidden");
            getUserNotes();
        }
    } catch (err) {
        console.error(err);
    }
});

async function getUserNotes() {
    try {
        let res = await fetch("https://note-sigma-black.vercel.app/api/v1/notes", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "token": `3b8ny__${Token}`
            }
        });
        let data = await res.json();
        displayUserNotes(data.notes);
        showmore.classList.add("hidden");  
        getagain.classList.remove("hidden"); 
    } catch (err) {
        console.error(err);
    }
}

getagain.addEventListener("click", function() {
    previous = 50; 
    getAllNotes();
});


getAllNotes();





