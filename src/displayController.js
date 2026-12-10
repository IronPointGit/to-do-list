export function bindNewTaskListBtn(onAddTaskList) {
    const newTaskListBtn = document.getElementById('newTaskListBtn');

    newTaskListBtn.addEventListener('click', () => {
        const listName = prompt('Name:');
       if(!listName || !listName.trim()) return;

       onAddTaskList(listName.trim());
    });
}


export function populateTaskLists(taskLists, onSelectList) {
    console.log(taskLists);
    const lists = document.querySelector('#lists');
    lists.textContent = "";
    taskLists.forEach(list => {
        const div = document.createElement('div');
        div.textContent = list.name;
        div.addEventListener('click', () => {onSelectList(list)});
        lists.append(div);
    })
};

export function populateTasks(tasks, onRemoveTask) {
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

        checkbox.addEventListener('change', (event) => {
                if(event.target.checked) {
                    task.toggleCompleted();
                    console.log(task.completed);
                }
                else {
                    task.toggleCompleted();
                    console.log(task.completed);
                }
        });

                const removeBtn = document.createElement('button');
                removeBtn.id = `btn-${task.name}`;
                removeBtn.textContent = 'X'
                removeBtn.addEventListener('click', () => {
                    onRemoveTask(task);
                
                
        });

        let taskName = document.createElement('h2');
        taskName.textContent = task.name;
        newDiv.append(checkbox, taskName, removeBtn);
        container.appendChild(newDiv);
    }};





