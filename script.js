/****************************************************
 * Task Manager using JSON & Local Storage
 * Instructor: Sohail Ahmed
 * Purpose:
 *  - Learn JSON.parse() & JSON.stringify()
 *  - Store data permanently in browser (Local Storage)
 ****************************************************/

/*
 Local Storage ONLY stores data in STRING format.
 So:
 - We use JSON.stringify() when saving data
 - We use JSON.parse() when reading data
*/

// Get tasks from local storage
// If no data exists, use an empty array []
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/*
 window.onload runs when the page is fully loaded.
 This ensures tasks are displayed automatically
 when the page refreshes.
*/
window.onload = function () {
    displayTasks();
};

/*
 addTask()
 - Reads user input
 - Validates input
 - Saves task in array
 - Stores updated array in local storage
*/
function addTask() {
    // Get input field
    let taskInput = document.getElementById("taskInput");

    // Get value entered by user
    let taskText = taskInput.value;

    // Validation: check empty input
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    // Add new task to tasks array
    tasks.push(taskText);

    // Save updated array in local storage (as JSON string)
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // Clear input field after adding task
    taskInput.value = "";

    // Refresh task list on UI
    displayTasks();
}

/*
 displayTasks()
 - Clears old list
 - Loops through tasks array
 - Creates list items dynamically
*/
function displayTasks() {
    // Get task list element
    let taskList = document.getElementById("taskList");

    // Clear existing tasks (important to avoid duplicates)
    taskList.innerHTML = "";

    // Loop through each task
    tasks.forEach(function (task, index) {
        // Create <li> element
        let li = document.createElement("li");

        // Set task text
        li.textContent = task;

        // Create delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";

        // Attach delete function with task index
        deleteBtn.onclick = function () {
            deleteTask(index);
        };

        // Add delete button inside list item
        li.appendChild(deleteBtn);

        // Add list item to task list
        taskList.appendChild(li);
    });
}

/*
 deleteTask(index)
 - Removes task from array using index
 - Updates local storage
 - Refreshes UI
*/
function deleteTask(index) {
    // Remove selected task from array
    tasks.splice(index, 1);

    // Update local storage after deletion
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // Refresh task list on UI
    displayTasks();
}