let tasks = [];

let deletedCount = 0;   
let editedCount = 0;   

let originalOrder = [];

const input = taskInput;
const list = taskList;


// Local Storage
function save(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("deleted", deletedCount);
    localStorage.setItem("edited", editedCount);
}

function load(){
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    deletedCount = parseInt(localStorage.getItem("deleted")) || 0;
    editedCount = parseInt(localStorage.getItem("edited")) || 0;

    originalOrder = [...tasks];
}


// Add a Task
function addTask(){

    let text = input.value.trim();

    if(text === "") return alert("Empty not allowed"); 

    if(tasks.includes(text.toLowerCase())) return alert("Duplicate"); 

    tasks.push(text.toLowerCase());

    input.value="";
    save();
    render();
}

addBtn.onclick = addTask;

// Enter 
input.addEventListener("keypress",(e)=>{
    if(e.key==="Enter") addTask();
});


// Render Tasks
function render(){

    list.innerHTML="";

    tasks.forEach((task,index)=>{

        let li = document.createElement("li");
        li.draggable=true; 

        // Cheackbox
        let cb=document.createElement("input");
        cb.type="checkbox";

        cb.onchange=()=>{
            li.classList.toggle("completed"); 
            updateCounts();
        };

        // Text 
        let span=document.createElement("span");
        span.textContent=task;

        // Edit 
        span.ondblclick=()=>{
            let newText=prompt("Edit task:",task);

            if(!newText) return;

            if(tasks.includes(newText.toLowerCase())) return alert("Duplicate"); 
            tasks[index]=newText.toLowerCase();

            editedCount++; 
            save();
            render();
        };

        // Highlight 
        li.onclick=()=>{
            li.classList.toggle("selected");
        };

        // Delete 
        let del=document.createElement("button");
        del.textContent="Delete";

        del.onclick=(e)=>{
            e.stopPropagation();

            if(confirm("Delete task?")){
                tasks.splice(index,1);
                deletedCount++; 
                save();
                render();
            }
        };

        li.append(cb,span,del);
        list.appendChild(li);


        // Drag drop 
        li.ondragstart=e=>{
            e.dataTransfer.setData("i",index);
        };

        li.ondragover=e=>e.preventDefault();

        li.ondrop=e=>{
            let from=e.dataTransfer.getData("i");
            [tasks[from],tasks[index]]=[tasks[index],tasks[from]];
            save();
            render();
        };
    });

    updateCounts();
}

// Remove Multiple
deleteSelected.onclick=()=>{

    let selected=document.querySelectorAll(".selected");

    if(!selected.length) return;

    if(confirm("Delete "+selected.length+" tasks?")){

        selected.forEach(li=>{
            let text=li.querySelector("span").textContent;
            tasks=tasks.filter(t=>t!==text);
            deletedCount++;
        });

        save();
        render();
    }
};


// Sorting
sortAsc.onclick=()=>{ tasks.sort(); render(); };
sortDesc.onclick=()=>{ tasks.sort().reverse(); render(); };
resetOrder.onclick=()=>{ tasks=[...originalOrder]; render(); };

// Theme
themeBtn.onclick=()=>{
    document.body.classList.toggle("dark");
};

// Counters
function updateCounts(){
    total.textContent=tasks.length;
    completed.textContent=document.querySelectorAll(".completed").length;
    deleted.textContent=deletedCount;
    edited.textContent=editedCount;
}

// Start
load();
render();
