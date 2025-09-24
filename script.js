const NotesContainer = document.querySelector(".notes-container")
const Button = document.querySelector(".btn")

let Notes = document.querySelectorAll(".input-box")

function ShowStorage(){
    NotesContainer.innerHTML = localStorage.getItem("notes")
}

ShowStorage()

function Storage(){
       localStorage.setItem("notes",NotesContainer.innerHTML)
}

Button.addEventListener("click",()=>{
    let InputBox = document.createElement("p")
    let Image = document.createElement("img")
    InputBox.classList = "input-box"
    InputBox.setAttribute("contenteditable","true")
    Image.src = "img/delete.png"
    NotesContainer.appendChild(InputBox).appendChild(Image)
})

NotesContainer.addEventListener("click", function(e) {           
    if (e.target.tagName === "IMG") {
        e.target.parentElement.remove();
        Storage();
    }
    else if (e.target.tagName === "P") {
        const Notes = document.querySelectorAll(".input-box");
        Notes.forEach(nt => {
            nt.addEventListener('keyup', function() {
                Storage();
            });
        });
    }
});            

document.addEventListener("Keydown",event =>{
    if (event.Key === "Enter") {
        document.execCommand("insertLineBreak")
        event.preventDefault()
    }
})