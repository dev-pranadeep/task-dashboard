let taskInput=document.getElementById("taskInput");
let addBtn=document.getElementById("addBtn");
let taskContainer=document.getElementById("taskContainer");
let search=document.getElementById("search");
let filter=document.getElementById("filter");
let darkBtn=document.getElementById("darkBtn");
let body=document.body;

let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

addBtn.addEventListener("click",()=>{

let taskText=taskInput.value;

if(taskText===""){
alert("Enter Task");
return;
}

let task={
text:taskText,
completed:false
};

tasks.push(task);
saveTasks();
renderTasks();
taskInput.value="";
});

function renderTasks(){
taskContainer.innerHTML="";
let searchText=search.value.toLowerCase();
for(let i=0;i<tasks.length;i++){
let task=tasks[i];
if(!task.text.toLowerCase().includes(searchText)){
continue;
}

if(filter.value==="completed" && !task.completed){
continue;
}

if(filter.value==="pending" && task.completed){
continue;
}

taskContainer.innerHTML+=`
<div class="bg-white p-4 rounded shadow flex justify-between items-center">
<h2 class="text-xl ${task.completed ? 'line-through text-gray-500':''}">
${task.text}
</h2>

<div class="flex gap-2">
<button onclick="completeTask(${i})" class="bg-green-500 text-white px-3 py-1 rounded">
Done
</button>

<button onclick="deleteTask(${i})" class="bg-red-500 text-white px-3 py-1 rounded">
Delete
</button>
</div>
</div>
`;
}
}

function completeTask(index){
tasks[index].completed=!tasks[index].completed;
saveTasks();
renderTasks();
}

function deleteTask(index){
tasks.splice(index,1);
saveTasks();
renderTasks();
}

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

search.addEventListener("input",()=>{
renderTasks();
});

filter.addEventListener("change",()=>{
renderTasks();
});

darkBtn.addEventListener("click",()=>{
body.classList.toggle("bg-black");
body.classList.toggle("text-white");
});

function updateClock(){
let now=new Date().toLocaleTimeString();
document.getElementById("clock").innerText=now;
}

setInterval(updateClock,1000);