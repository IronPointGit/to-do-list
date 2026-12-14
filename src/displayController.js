import {format, parseISO} from 'date-fns';

export function bindNewTaskListBtn(onAddTaskList) {
    const newTaskListBtn = document.getElementById('newTaskListBtn');

    newTaskListBtn.addEventListener('click', () => {
        const listName = prompt('Name:');
       if(!listName || !listName.trim()) return;

       onAddTaskList(listName.trim());
    });
}


export function populateTaskLists(taskLists, onSelectList) {
    const lists = document.querySelector('#lists');
    lists.textContent = "";
    taskLists.forEach(list => {
        const div = document.createElement('div');
        div.textContent = list.name;
        div.addEventListener('click', () => {onSelectList(list)});
        lists.append(div);

    })
};

export function populateTasks(tasks, onRemoveTask, onToggleTask) {
    const container = document.querySelector('.container');
    container.textContent = ""; 
    for(const task of tasks) {
        let newDiv = document.createElement('div');
        newDiv.id = task.name
        newDiv.className = 'taskCard'

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = `completed-${task.name}`
        checkbox.className = 'completed';
        checkbox.checked = task.completed;

        const label = document.createElement('label');
        label.htmlFor = `completed-${task.name}`
        label.textContent = 'Completed:';

        checkbox.addEventListener('change', () => {
                task.toggleCompleted();
                if(onToggleTask) onToggleTask();
        });

                const removeBtn = document.createElement('button');
                removeBtn.id = `btn-${task.name}`;
                removeBtn.textContent = 'X'
                removeBtn.addEventListener('click', () => {
                    onRemoveTask(task);
                
                
        });

        let taskName = document.createElement('h2');
        taskName.textContent = task.name;
        let taskPriority = document.createElement('p');
        taskPriority.textContent = task.priority
        let taskDate = document.createElement('span');
        if(task.dueDate) {
            const parsedDate = parseISO(task.dueDate);
            taskDate.textContent = format(parsedDate, 'MMM d, yyyy')
        } else {
            taskDate.textContent = 'No due date'
        }
        
        newDiv.append(checkbox, taskName, removeBtn, taskPriority);
        newDiv.appendChild(taskDate);
        container.appendChild(newDiv);
    }};





