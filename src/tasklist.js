import Task from "./task.js"



class TaskList {
    constructor(name, tasks = [], id = crypto.randomUUID()) {
        this.name = name;
        this.tasks = tasks.map(t => Object.assign(new Task(), t));
        this.id =crypto.randomUUID();
    }

    getTask(task) {
        return this.tasks.find((t) => t === task);
    }

    addTask(name, description, dueDate, priority) {
        const task = new Task(name, description, dueDate, priority)
        this.tasks.unshift(task);
    }
        
    removeTask(task) {
        this.tasks.splice(this.tasks.indexOf(task), 1);
    }

    getTasks() {
        return this.tasks;
    }


    
};

export default TaskList