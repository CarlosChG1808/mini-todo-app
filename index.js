const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const empty = document.getElementById("empty");

const editBtn = document.querySelector(".edit-select");
const deleteBtn = document.querySelector(".delete-select");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = input.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    li.textContent = text;
    li.classList.add("item");

    // SELECCIONAR TAREA
    li.addEventListener("click", () => {
    
        const selected = document.querySelector(".selected");
        if (selected) selected.classList.remove("selected");

        // PARA SELECCIONAR OTRA TAREA
        li.classList.add("selected");
    });

    list.appendChild(li);
    input.value = "";
    input.focus();

    empty.style.display = "none";
});

// PARA EDITAR TAREA
editBtn.addEventListener("click", () => {
    const selected = document.querySelector(".selected");
    if (!selected) return alert("Selecciona un elemento");

    const nuevo = prompt("Edita el texto:", selected.textContent);
    if (nuevo && nuevo.trim() !== "") {
        selected.textContent = nuevo.trim();
    }
});

// PARA BORRAR TAREA
deleteBtn.addEventListener("click", () => {
    const selected = document.querySelector(".selected");
    if (!selected) return alert("Selecciona un elemento");

    selected.remove();

    if (list.children.length === 0) {
        empty.style.display = "block";
    }
});
