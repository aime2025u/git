
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Display tasks when page loads
displayTasks();



function addTask(){

    let input = document.getElementById("taskInput");

    let text = input.value;


    if(text===""){

        alert("Enter task");

        return;

    }


    let task={

        id:Date.now(),

        name:text,

        completed:false

    };


    tasks.push(task);


    saveTasks();


    input.value="";


    displayTasks();

}




function displayTasks(){

    let list=document.getElementById("taskList");


    list.innerHTML="";


    tasks.forEach(task=>{


        let li=document.createElement("li");


        li.innerHTML=`

        <span class="${task.completed?'completed':''}"
        onclick="completeTask(${task.id})">

        ${task.name}

        </span>


        <div class="actions">

        <button class="edit"
        onclick="editTask(${task.id})">
        Edit
        </button>


        <button onclick="deleteTask(${task.id})">
        Delete
        </button>


        </div>

        `;


        list.appendChild(li);


    });


}




function completeTask(id){


    tasks = tasks.map(task=>{


        if(task.id===id){

            task.completed=!task.completed;

        }


        return task;


    });



    saveTasks();

    displayTasks();


}




function deleteTask(id){


    tasks = tasks.filter(task=>task.id!==id);


    saveTasks();

    displayTasks();


}





function editTask(id){


    let task=tasks.find(task=>task.id===id);


    let newName=prompt(
        "Edit Task",
        task.name
    );


    if(newName){


        task.name=newName;


        saveTasks();

        displayTasks();

    }


}




function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}