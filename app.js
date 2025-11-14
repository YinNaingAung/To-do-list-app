let InputBox = document.getElementById("input-box");
let listContainer = document.getElementById("list-container")

function AddTask(){
    if(InputBox.value === ""){
        alert("You must write something")
    }else{
        let li = document.createElement("LI");
        listContainer.appendChild(li);

        let p = document.createElement("P");
        p.classList.add("task-list");
        p.textContent = InputBox.value;
        li.appendChild(p)

        let span = document.createElement("SPAN");
        span.textContent = "\u00d7";
        li.appendChild(span)

    }
    InputBox.value = "";
    saveData()

}
listContainer.addEventListener("click",e=>{
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData()
    }else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData()
    }
},false)

function saveData(){
    localStorage.setItem("data",listContainer.innerHTML)
}
function showData(){
    listContainer.innerHTML= localStorage.getItem("data")
}
showData()
