class task {
    name;
    done = false;
}

let list = localStorage.getItem("todos");

let addButton = document.querySelector("#addButton");
let input = document.querySelector("#nextTask");
let tasks = list ? JSON.parse(list) : [];
let editing =  -1;



const toggle = (evt, i) => {
    tasks[i].done = evt.target.checked;
    render();
}





const render = () => {
    let parents = document.querySelector(".tasks");
    parents.replaceChildren();

    for (let i = 0; i < tasks.length; i++) {
        let ts = document.createElement("div");
        ts.className = "task";
        ts.id = `task-${i}`;

        let checkBoxDiv = document.createElement("div");
        checkBoxDiv.className = "checkbox";
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "checkboxButton";
        checkbox.checked = tasks[i]["done"];
        checkbox.addEventListener("click", (e) => {
            toggle(e, i);
            localStorage.setItem("todos", JSON.stringify(tasks));

        });
        checkBoxDiv.appendChild(checkbox);

        let taskNameDiv = document.createElement("div");
        taskNameDiv.className = "taskName";
        taskNameDiv.innerText = tasks[i].name;
        if (tasks[i]["done"] === true) {
            taskNameDiv.style.fontFamily = '"Italianno", cursive';
            taskNameDiv.style.textDecoration = "line-through";
            taskNameDiv.style.fontWeight = "200";

        }

        let editDiv = document.createElement("div");
        editDiv.className = "edit";
        let editIcon = document.createElement("i");
        editIcon.className = "fa-solid fa-pen-to-square";
        editIcon.addEventListener("click", (e) => {
            input.value = tasks[i].name;
            addButton.textContent = "UPDATE";
            addButton.style.backgroundColor = "green";
            editing = i;
            input.focus();
            input.select();
            localStorage.setItem("todos", JSON.stringify(tasks));
            
        })
        editDiv.appendChild(editIcon);

        let deleteDiv = document.createElement("div");
        deleteDiv.className = "delete";
        let deleteIcon = document.createElement("i");
        deleteIcon.className = "fa-solid fa-trash";
        deleteIcon.addEventListener("click", (e) => {
            if (editing === -1) {
                tasks.splice(i, 1);
                localStorage.setItem("todos", JSON.stringify(tasks));
                render();
            }
        })
        deleteDiv.appendChild(deleteIcon);


        ts.append(checkBoxDiv, taskNameDiv, editDiv, deleteDiv);
        parents.appendChild(ts);
    }
};




addButton.addEventListener("click", () => {
    if (editing === -1 && input.value !== "") {
        let s = input.value;
        let obj = new task;
        obj.name = s;

        tasks.push(obj);

        render();
        input.value = "";
        localStorage.setItem("todos", JSON.stringify(tasks));
    }
    else if (input.value !== "") {
        tasks[editing].name = input.value;

        render();
        input.value = "";
        addButton.textContent = "ADD";
        addButton.style.backgroundColor = "red";
        editing = -1;
        localStorage.setItem("todos", JSON.stringify(tasks));

    }
})


input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        if (editing === -1 && input.value !== "") {
            let s = input.value;
            let obj = new task;
            obj.name = s;
            tasks.push(obj);
            render();
            input.value = "";
            localStorage.setItem("todos", JSON.stringify(tasks));
        }
        else if (input.value !== "") {
            tasks[editing].name = input.value;
            render();
            input.value = "";
            addButton.textContent = "ADD";
            addButton.style.backgroundColor = "red";
            editing = -1;
            localStorage.setItem("todos", JSON.stringify(tasks));


        }
    }
})

render();

