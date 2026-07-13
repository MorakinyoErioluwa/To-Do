// Select DOM elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById("empty-state");
const allBtn = document.getElementById('all-btn');
const activeBtn = document.getElementById('active-btn');
const completedBtn = document.getElementById('completed-btn');
const clearBtn = document.getElementById('clear-btn');


//create a task
function createTask(taskValue, completed=false){
    const taskItem = document.createElement("li");
    const leftDiv = document.createElement("div");
    const checkBox = document.createElement("input");
    const taskText = document.createElement("span");
    const rightDiv = document.createElement("div");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    //apply tailwind classes 
    taskItem.className ="flex items-center justify-between rounded-2xl border border-gray-100 bg-yellow-50 p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md";
    leftDiv.className = "flex items-center gap-4 flex-1";
    rightDiv.className = "flex items-center gap-1";
    taskText.className = "text-gray-700 font-medium grow";
    editButton.className ="rounded-xl p-2 text-gray-400 transition-all duration-200 hover:bg-yellow-100 hover:text-yellow-600";
    deleteButton.className ="rounded-xl p-2 text-gray-400 transition-all duration-200 hover:bg-red-100 hover:text-red-600";
    checkBox.className = "h-6 w-6 accent-yellow-500 text-white cursor-pointer transition-all";

    //set the task content
    taskText.textContent = taskValue;

    //set the input type
    checkBox.type = "checkbox";

    //set the completion status
    checkBox.checked = completed;
    if (completed) {
        taskText.classList.add("line-through", "text-red-400");
    }

    //build the task structure
    taskList.append(taskItem);
    taskItem.append(leftDiv, rightDiv);
    leftDiv.append(checkBox, taskText);
    rightDiv.append(editButton, deleteButton);

    //edit icon
    editButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
     stroke-width="1.5" stroke="currentColor" class="h-5 w-5"> <path stroke-linecap="round" stroke-linejoin="round"
    d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13L2.25 21.75l.8-2.685a4.5 4.5 0 011.13-1.897L16.862 4.487z"/>
    </svg>`;

    //delete icon
    deleteButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"
    class="h-5 w-5"> <path stroke-linecap="round" stroke-linejoin="round"
    d="M6 7.5h12m-9 0V6a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0115 6v1.5m-7.5 0v12A2.25 2.25 0 009.75 21.75h4.5A2.25 2.25 0 0016.5 19.5v-12"/>
   </svg>`;

    //to delete a task
     deleteButton.addEventListener("click", function(){
      taskItem.remove();
      saveTasks(); // Save tasks after deletion
      toggleEmptyState();
     })

     //mark a task as completed
    checkBox.addEventListener("change", function () {
      taskText.classList.toggle("line-through");
      taskText.classList.toggle("text-red-400");

      saveTasks();
    });

    //edit an existing task
    editButton.addEventListener("click", function (){
    const editInput = document.createElement("input");

    editInput.value = taskText.textContent;

    editInput.className ="grow rounded-lg border border-gray-300 px-2 py-1";

    taskText.replaceWith(editInput);
    editInput.focus();
   

    editInput.addEventListener("keydown", function (e) {
          if (e.key === "Enter") {

             if (editInput.value.trim() === "") {
                  alert("Please enter a task oo");
                  return;
              }

              taskText.textContent = editInput.value;
              editInput.replaceWith(taskText);

               saveTasks();
          }
      });
     
  })
}

//Add New Task
taskForm.addEventListener("submit", function(e){
  //prevent the page from refreshing
  e.preventDefault()

  //prevents empty tasks from being added by the user
  if(taskInput.value.trim() === "") {
    alert('Please enter a task oo');
   return;
  }

  createTask(taskInput.value);
  saveTasks(); // Save tasks after adding a new task
  toggleEmptyState();
  
  //clear the input after adding a task
taskInput.value = '';
taskInput.focus();
});

// Highlight the selected filter button
function setActiveFilter(activeButton) {
    const buttons = [allBtn, activeBtn, completedBtn];

    buttons.forEach(function (button) {
        button.classList.remove("bg-yellow-500", "text-white");
        button.classList.add("bg-yellow-100", "text-yellow-700");
    });

    activeButton.classList.remove("bg-yellow-100", "text-yellow-700");
    activeButton.classList.add("bg-yellow-500", "text-white");
}
  

//show completed tasks
completedBtn.addEventListener("click", function () {
    setActiveFilter(completedBtn);

    const tasks = taskList.querySelectorAll("li");

    tasks.forEach(function(task){

        const checkBox = task.querySelector('input[type="checkbox"]');

        if(checkBox.checked){
            task.style.display = "";
        } else{
            task.style.display = "none";
        }

    })
    
})

//show active tasks
activeBtn.addEventListener("click", function () {
    setActiveFilter(activeBtn);

    const tasks = taskList.querySelectorAll("li");

    tasks.forEach(function (task) {
        const checkBox = task.querySelector('input[type="checkbox"]');

        if (!checkBox.checked) {
            task.style.display = "";
        } else {
            task.style.display = "none";
        }
    });
});

//show all tasks
allBtn.addEventListener("click", function () {

    setActiveFilter(allBtn);
    const tasks = taskList.querySelectorAll("li");

    tasks.forEach(function (task) {
        task.style.display = "";
    });
});

//remove completed tasks
clearBtn.addEventListener("click", function () {

    const tasks = taskList.querySelectorAll("li");

    tasks.forEach(function (task) {

        const checkBox = task.querySelector('input[type="checkbox"]');

        if (checkBox.checked) {
        task.remove();  
    } 

    });
    saveTasks();
    toggleEmptyState();
});

//Save tasks to Local Storage
function saveTasks() {

    const tasks = taskList.querySelectorAll("li");
    const savedTasks = [];

    tasks.forEach(function (task) {

        const checkBox = task.querySelector('input[type="checkbox"]');
        const taskText = task.querySelector("span");

        savedTasks.push({
            text: taskText.textContent,
            completed: checkBox.checked
        });

    });

    localStorage.setItem("tasks", JSON.stringify(savedTasks));
}

function toggleEmptyState() {
    const tasks = taskList.querySelectorAll("li");

    if (tasks.length === 0) {
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
    }
}


function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");
    const tasks = JSON.parse(savedTasks) || [];

    tasks.forEach(function (task) {
    createTask(task.text, task.completed);
});
}
loadTasks();
setActiveFilter(allBtn);
toggleEmptyState();
