
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Function to add a task
function addTask() {

    let task = taskInput.value.trim();

    // Check if input is empty
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    let li = document.createElement("li");

    // Add task text
    li.textContent = task;

    // Delete task when clicked
    li.addEventListener("click", function() {
        li.remove();
    });

    // Add task to the list
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";
}

// Add task when button is clicked
addBtn.addEventListener("click", addTask);

// Add task when Enter is pressed
taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});
