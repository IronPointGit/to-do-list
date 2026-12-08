class Task {
    constructor(name, description, dueDate, priority) {
        this.name = name;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.completed = false;
    }

    getTaskName() {
        console.log(this.name);
    }
};

class TaskList {
    constructor() {
        this.tasks = [];
    }

    getTask(task) {
        this.tasks.find(task.name)
    }

    setTask(task) {
        this.tasks.push(task);
    }
}