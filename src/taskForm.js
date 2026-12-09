// taskForm.js
export function initTaskForm(onSubmitCallback) {
  const dialog = document.getElementById('formDialog');
  const taskForm = dialog.querySelector('form');
  const newTaskBtn = document.getElementById('newTaskBtn');
  const closeTaskBtn = document.getElementById('closeBtn');

  newTaskBtn.addEventListener('click', () => dialog.showModal());
  closeTaskBtn.addEventListener('click', () => dialog.close());

  taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const formData = new FormData(taskForm);
    const data = Object.fromEntries(formData.entries());
    
    // Pass the data to whatever function needs it
    if (onSubmitCallback) {
      onSubmitCallback(data);
    }

    taskForm.reset();
    dialog.close();
  });
}

