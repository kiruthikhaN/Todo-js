let todo = [];
let initTaskButton = document.querySelector('#addTaskButton');
let addTaskContainer = document.querySelector('#addTaskContainer');
let addTask = document.getElementById('addTask');
let taskInput = document.getElementById('task');
let dueDateInput = document.getElementById('dueDate');
let todosContainer = document.getElementById('todosContainer');
const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
};

initTaskButton.addEventListener('click', () => {
    addTaskContainer.classList.remove('hidden');
})

let statusClass = "";

function renderTodo() {
    todo.forEach((todos, index) => {
        if(todos.status === "completed") {
            statusClass = 'bg-green-100 border-green-400' 
        }else{
            statusClass = "border-neutral-200"
        }

        let date = new Date(todos.dueDate);
        fDate = date.toLocaleDateString("en", options);
        let kirthi = document.createElement('div');
        kirthi.innerHTML = `<div id="taskStatus" class="border  p-3 rounded-xl hover:shadow-lg ${statusClass}">
            <div class="flex justify-between">
              <div class="flex gap-3 ">
                <input type="checkbox">
                <p>${todos.task}</p>
              </div>
            </div>
            <p class="mt-1 text-[14px] font-light text-sm">${fDate}</p>
              <div class="flex gap-5">
                <button id="task-completed" data-id=${index} class="text-neutral-400 hover:text-green-600 flex gap-3 font-light mt-2 text-sm items-center"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check2-circle" viewBox="0 0 16 16">
                    <path d="M2.5 8a5.5 5.5 0 0 1 8.25-4.764.5.5 0 0 0 .5-.866A6.5 6.5 0 1 0 14.5 8a.5.5 0 0 0-1 0 5.5 5.5 0 1 1-11 0"/>
                    <path d="M15.354 3.354a.5.5 0 0 0-.708-.708L8 9.293 5.354 6.646a.5.5 0 1 0-.708.708l3 3a.5.5 0 0 0 .708 0z"/>
                  </svg> Mark as done</button>
              <button id="delete-task" data-id=${index} class="text-neutral-300 hover:text-red-500 flex gap-2 font-light mt-2 text-sm items-center"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16">
              <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
              </svg></i>Delete</button>
              <button id="undo-task" data-id=${index} class="text-neutral-300 hover:text-purple-500 flex gap-2 font-light mt-2 text-sm items-center"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-arrow-counterclockwise" viewBox="0 0 16 16">
              <path fill-rule="evenodd" d="M8 3a5 5 0 1 1-4.546 2.914.5.5 0 0 0-.908-.417A6 6 0 1 0 8 2z"/>
              <path d="M8 4.466V.534a.25.25 0 0 0-.41-.192L5.23 2.308a.25.25 0 0 0 0 .384l2.36 1.966A.25.25 0 0 0 8 4.466"/>
              </svg></i>Mark as undone</button>
            </div>`;
        
        todosContainer.appendChild(kirthi);
        
    })

    let taskCompletedBtn = document.querySelectorAll('#task-completed');
        taskCompletedBtn.forEach((taskCompleted) => {
            taskCompleted.addEventListener('click', (e) => {
                let input= e.target.getAttribute('data-id'); 
                let todos= todo[input]; 
                todos.status="completed";
                todosContainer.innerHTML = ""

                renderTodo();
                
        
            })
        })

        let taskDeleteBtn=document.querySelectorAll('#delete-task');
        taskDeleteBtn.forEach((deleteTask)=>{
            deleteTask.addEventListener('click',(e) =>{
            let index = e.target.getAttribute('data-id'); 
            todo.splice(index, 1);
             todosContainer.innerHTML = ""
            renderTodo();

            })
        
        })
        
        let taskUndone = document.querySelectorAll('#undo-task');
        taskUndone.forEach((btn)=>{
            btn.addEventListener('click', (e)=>{
        let event = e.target.getAttribute('data-id');
        let element = todo[event];
        element.status= '';
        todosContainer.innerHTML = ""
            renderTodo();

            })
        })

}

addTask.addEventListener('click', () => {
    let task = {
        task: taskInput.value,
        dueDate: dueDateInput.value,
    }
    addTaskContainer.classList.add('hidden')
    todo.push(task);
    console.log(task);
    todosContainer.innerHTML = ""

    renderTodo();
})

let example1=document.getElementById('todosContainer')
new Sortable(example1, {
    animation: 150,
    ghostClass: 'blue-background-class'
});