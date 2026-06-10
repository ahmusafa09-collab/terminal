const input = document.getElementById("input-todo")
const btnAdd = document.getElementById("btn-add-todo")
const listTodo = document.getElementById("listTodo")


console.todos
//load data dari localstorage
let todos = JSON.parse(localStorage.getItem("todos")) || [];

renderTodo()

function renderTodo() {
    listTodo.innerHTML = "";

    todos.forEach( (todo, index) => {
        const li = document.createElement("li")

        li.className = todo.done 
        ? "w-[300] flex justify-between items-center p-3 rounded-md bg-gray-200 my-3 bg-yellow-200 line-through"
        : "w-[300] flex justify-between items-center p-3 rounded-md bg-gray-200 my-3 "

        li.innerHTML = `
             <span>${todo.text}</span>
               
                    <button onClick="togleTodo(${index})" class="font-bold p-2 text-sm bg-green-200 hover:cursor-pointer hover:bg-green-300 rounded-md">O</button>
                    <button onClick="deleteTodo(${index})" class="font-bold p-2 text-sm bg-red-200 hover:cursor-pointer hover:bg-red-300 rounded-md">X</button>
                    
               
        
        `
        listTodo.appendChild(li)
    })
}

btnAdd.addEventListener("click", () => {
    const text = input.value.trim();

    if( text === "") return alert("input ga boleh kosong")
    todos.push({
        text : text,
        done : false
    })

    input.value = "";
    saveData()
    renderTodo()
})

function saveData () {
    localStorage.setItem("todos",JSON.stringify(todos))
}

function deleteTodo (index) {
    

    const conf = confirm (`apa kamu yakin mo menghapusnya list urut ${index +1}`)

    if (conf === true){
        todos.splice (index, 1);
    saveData()
    renderTodo()

    alert(`list urut ${index+1} berhasil dihapus`)
    }

    
}

function togleTodo(index) {
    todos[index].done = !todos[index].done;
    saveData()
    renderTodo()
    if(todos[index].done === true) return alert(`list urut ${index+1} sudah dibeli`)

    
}