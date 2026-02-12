const loadTodo = () =>{
    const url = "https://jsonplaceholder.typicode.com/todos";
    fetch(url)
    .then(res=>res.json())
    .then(data=>{
        // console.log(data);
        displayTodo(data);

    })
}

/*"userId": 1,
"id": 1,
"title": "delectus aut autem",
"completed": false
*/ 

const displayTodo = (todos) =>{
    // console.log(todos);

    // 1. get the container and empty it
    const todoContainer =document.getElementById("todo-container");
    todoContainer.innerHTML = "";
    todos.forEach(todo=>{
        // console.log(todo.title);
        // 2. create an element
        const todoCard = document.createElement("div");
        todoCard.innerHTML = `
           <div class="todo-card">
           <p>${todo.completed == true ?
             `<i class="fa-solid fa-square-check"></i>` 
             : `<i class="fa-regular fa-square-check"></i>`}
           </p>
            <h3>${todo.title}</h3>
        </div>
        `;
// 3.add to the container
    todoContainer.append(todoCard);
    })
}


loadTodo();