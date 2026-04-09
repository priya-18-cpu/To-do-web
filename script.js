function addTask() {

let taskInput = document.getElementById("taskInput");
let taskDate = document.getElementById("taskDate");
let taskList = document.getElementById("taskList");

if (taskInput.value === "") {
alert("Please enter a task");
return;
}

let li = document.createElement("li");

let taskText = document.createElement("span");
taskText.innerHTML =
taskInput.value + "<br><small>" +
taskDate.value + "</small>";

li.appendChild(taskText);

let buttonDiv = document.createElement("div");
buttonDiv.className = "task-buttons";

/* Complete Button */

let completeBtn = document.createElement("button");
completeBtn.innerText = "Done";

completeBtn.onclick = function () {
li.classList.toggle("completed");
};

/* Edit Button */

let editBtn = document.createElement("button");
editBtn.innerText = "Edit";

editBtn.onclick = function () {

let newTask =
prompt("Edit task:", taskInput.value);

if (newTask !== null) {
taskText.innerHTML =
newTask + "<br><small>" +
taskDate.value + "</small>";
}

};

/* Delete Button */

let deleteBtn = document.createElement("button");
deleteBtn.innerText = "Delete";
deleteBtn.className = "delete-btn";

deleteBtn.onclick = function () {
taskList.removeChild(li);
};

buttonDiv.appendChild(completeBtn);
buttonDiv.appendChild(editBtn);
buttonDiv.appendChild(deleteBtn);

li.appendChild(buttonDiv);

taskList.appendChild(li);

taskInput.value = "";
taskDate.value = "";

}