let todo = [];

let req = prompt("Please enter your request.");

while (true) {

    if (req === "quit") {
        console.log("closing app");
        break;
    }

    if (req === "list") {

        console.log("-----------");

        for (let task of todo) {
            console.log(task);
        }

        console.log("-----------");

    } else if (req === "add") {

        let task = prompt("Please enter the task you want to add");
        todo.push(task);

        console.log("task added");

    } else if (req === "delete") {

        let task = prompt("Please enter the task you want to delete");

        let index = todo.indexOf(task);

        if (index !== -1) {
            todo.splice(index, 1);
            console.log("task deleted");
        } else {
            console.log("task not found");
        }
    }

    req = prompt("Please enter your request.");
}