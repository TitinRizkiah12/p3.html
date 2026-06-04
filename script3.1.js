document.addEventListener("DOMContentLoaded", () => {

    const todoInput = document.getElementById("todo-input");
    const addBtn = document.getElementById("add-btn");
    const todoList = document.getElementById("todo-list");

    let todos = JSON.parse(localStorage.getItem("todos")) || [];

    function saveTodos() {
        localStorage.setItem("todos", JSON.stringify(todos));
    }

    function renderTodos() {
        todoList.innerHTML = "";

        todos.forEach((todo) => {
            const li = document.createElement("li");

            li.className =
                "flex justify-between items-center p-3 border rounded";

            const span = document.createElement("span");
            span.textContent = todo.text;
            span.style.cursor = "pointer";

            if (todo.completed) {
                span.classList.add("line-through", "text-gray-500");
            }

            span.addEventListener("click", () => {
                toggleTodo(todo.id);
            });

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Hapus";
            deleteBtn.className = "text-red-500 hover:text-red-700";

            deleteBtn.addEventListener("click", () => {
                deleteTodo(todo.id);
            });

            li.appendChild(span);
            li.appendChild(deleteBtn);

            todoList.appendChild(li);
        });
    }

    function addTodo() {
        const value = todoInput.value.trim();

        if (value === "") return;

        todos.push({
            id: Date.now(),
            text: value,
            completed: false
        });

        saveTodos();
        renderTodos();

        todoInput.value = "";
        todoInput.focus();
    }

    function toggleTodo(id) {
        todos = todos.map(todo =>
            todo.id === id
                ? { ...todo, completed: !todo.completed }
                : todo
        );

        saveTodos();
        renderTodos();
    }

    function deleteTodo(id) {
        todos = todos.filter(todo => todo.id !== id);

        saveTodos();
        renderTodos();
    }

    addBtn.addEventListener("click", addTodo);

    todoInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            addTodo();
        }
    });

    renderTodos();
});