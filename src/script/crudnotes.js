document.addEventListener("DOMContentLoaded", () => {
    const AddNote = document.querySelector(".AddNote");
    const NoteContent = document.getElementById("NoteContent");
    const NoteTitle = document.getElementById("NoteTitle");
    const usertoken = localStorage.getItem("userToken");
    const Logout = document.querySelector(".Logout");

    if (!usertoken) {
        window.location.href = "signIn.html";
    }
    AddNote.addEventListener("click", async function() {
        console.log("hi");
        console.log(usertoken);
        try {
            let res = await fetch("https://note-sigma-black.vercel.app/api/v1/notes", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Token': `3b8ny__${usertoken}`
                },
                body: JSON.stringify({
                    "title": NoteTitle.value,
                    "content": NoteContent.value
                })
            });
            let finalres = await res.json();
            console.log(finalres);
            clearform();
        } catch (error) {
            console.error("Network error:", error);
        }
    });

    function clearform() {
        NoteTitle.value = null;
        NoteContent.value = null;
    }
    Logout.addEventListener("click", function() {
        console.log("hi");
        localStorage.removeItem("userToken");
        window.location.href = "signIn.html";
    });
});


