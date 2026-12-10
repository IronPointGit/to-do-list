/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./src/displayController.js"
/*!**********************************!*\
  !*** ./src/displayController.js ***!
  \**********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   bindNewTaskListBtn: () => (/* binding */ bindNewTaskListBtn),\n/* harmony export */   populateTaskLists: () => (/* binding */ populateTaskLists),\n/* harmony export */   populateTasks: () => (/* binding */ populateTasks)\n/* harmony export */ });\nfunction bindNewTaskListBtn(onAddTaskList) {\n    const newTaskListBtn = document.getElementById('newTaskListBtn');\n\n    newTaskListBtn.addEventListener('click', () => {\n        const listName = prompt('Name:');\n       if(!listName || !listName.trim()) return;\n\n       onAddTaskList(listName.trim());\n    });\n}\n\n\nfunction populateTaskLists(taskLists, onSelectList) {\n    console.log(taskLists);\n    const lists = document.querySelector('#lists');\n    lists.textContent = \"\";\n    taskLists.forEach(list => {\n        const div = document.createElement('div');\n        div.textContent = list.name;\n        div.addEventListener('click', () => {onSelectList(list)});\n        lists.append(div);\n    })\n};\n\nfunction populateTasks(tasks, onRemoveTask) {\n    const container = document.querySelector('.container');\n    container.textContent = \"\"; \n    for(const task of tasks) {\n        let newDiv = document.createElement('div');\n        newDiv.id = task.name\n        newDiv.className = 'taskCard'\n\n        const checkbox = document.createElement('input');\n        checkbox.type = 'checkbox';\n        checkbox.id = `completed-${task.name}`\n        checkbox.className = 'completed';\n        checkbox.checked = task.completed;\n\n        const label = document.createElement('label');\n        label.htmlFor = `completed-${task.name}`\n        label.textContent = 'Completed:';\n\n        checkbox.addEventListener('change', (event) => {\n                if(event.target.checked) {\n                    task.toggleCompleted();\n                    console.log(task.completed);\n                }\n                else {\n                    task.toggleCompleted();\n                    console.log(task.completed);\n                }\n        });\n\n                const removeBtn = document.createElement('button');\n                removeBtn.id = `btn-${task.name}`;\n                removeBtn.textContent = 'X'\n                removeBtn.addEventListener('click', () => {\n                    onRemoveTask(task);\n                \n                \n        });\n\n        let taskName = document.createElement('h2');\n        taskName.textContent = task.name;\n        newDiv.append(checkbox, taskName, removeBtn);\n        container.appendChild(newDiv);\n    }};\n\n\n\n\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvZGlzcGxheUNvbnRyb2xsZXIuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQU87QUFDUDs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQSxLQUFLO0FBQ0w7OztBQUdPO0FBQ1A7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsNkNBQTZDLG1CQUFtQjtBQUNoRTtBQUNBLEtBQUs7QUFDTDs7QUFFTztBQUNQO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsbUNBQW1DLFVBQVU7QUFDN0M7QUFDQTs7QUFFQTtBQUNBLHFDQUFxQyxVQUFVO0FBQy9DOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7O0FBRVQ7QUFDQSxzQ0FBc0MsVUFBVTtBQUNoRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUzs7QUFFVDtBQUNBO0FBQ0E7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG8tZG8tbGlzdC8uL3NyYy9kaXNwbGF5Q29udHJvbGxlci5qcz8yZjA5Il0sInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBmdW5jdGlvbiBiaW5kTmV3VGFza0xpc3RCdG4ob25BZGRUYXNrTGlzdCkge1xuICAgIGNvbnN0IG5ld1Rhc2tMaXN0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ25ld1Rhc2tMaXN0QnRuJyk7XG5cbiAgICBuZXdUYXNrTGlzdEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgbGlzdE5hbWUgPSBwcm9tcHQoJ05hbWU6Jyk7XG4gICAgICAgaWYoIWxpc3ROYW1lIHx8ICFsaXN0TmFtZS50cmltKCkpIHJldHVybjtcblxuICAgICAgIG9uQWRkVGFza0xpc3QobGlzdE5hbWUudHJpbSgpKTtcbiAgICB9KTtcbn1cblxuXG5leHBvcnQgZnVuY3Rpb24gcG9wdWxhdGVUYXNrTGlzdHModGFza0xpc3RzLCBvblNlbGVjdExpc3QpIHtcbiAgICBjb25zb2xlLmxvZyh0YXNrTGlzdHMpO1xuICAgIGNvbnN0IGxpc3RzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI2xpc3RzJyk7XG4gICAgbGlzdHMudGV4dENvbnRlbnQgPSBcIlwiO1xuICAgIHRhc2tMaXN0cy5mb3JFYWNoKGxpc3QgPT4ge1xuICAgICAgICBjb25zdCBkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgZGl2LnRleHRDb250ZW50ID0gbGlzdC5uYW1lO1xuICAgICAgICBkaXYuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7b25TZWxlY3RMaXN0KGxpc3QpfSk7XG4gICAgICAgIGxpc3RzLmFwcGVuZChkaXYpO1xuICAgIH0pXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gcG9wdWxhdGVUYXNrcyh0YXNrcywgb25SZW1vdmVUYXNrKSB7XG4gICAgY29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmNvbnRhaW5lcicpO1xuICAgIGNvbnRhaW5lci50ZXh0Q29udGVudCA9IFwiXCI7IFxuICAgIGZvcihjb25zdCB0YXNrIG9mIHRhc2tzKSB7XG4gICAgICAgIGxldCBuZXdEaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgbmV3RGl2LmlkID0gdGFzay5uYW1lXG4gICAgICAgIG5ld0Rpdi5jbGFzc05hbWUgPSAndGFza0NhcmQnXG5cbiAgICAgICAgY29uc3QgY2hlY2tib3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbnB1dCcpO1xuICAgICAgICBjaGVja2JveC50eXBlID0gJ2NoZWNrYm94JztcbiAgICAgICAgY2hlY2tib3guaWQgPSBgY29tcGxldGVkLSR7dGFzay5uYW1lfWBcbiAgICAgICAgY2hlY2tib3guY2xhc3NOYW1lID0gJ2NvbXBsZXRlZCc7XG4gICAgICAgIGNoZWNrYm94LmNoZWNrZWQgPSB0YXNrLmNvbXBsZXRlZDtcblxuICAgICAgICBjb25zdCBsYWJlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2xhYmVsJyk7XG4gICAgICAgIGxhYmVsLmh0bWxGb3IgPSBgY29tcGxldGVkLSR7dGFzay5uYW1lfWBcbiAgICAgICAgbGFiZWwudGV4dENvbnRlbnQgPSAnQ29tcGxldGVkOic7XG5cbiAgICAgICAgY2hlY2tib3guYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgaWYoZXZlbnQudGFyZ2V0LmNoZWNrZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdGFzay50b2dnbGVDb21wbGV0ZWQoKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2codGFzay5jb21wbGV0ZWQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGFzay50b2dnbGVDb21wbGV0ZWQoKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2codGFzay5jb21wbGV0ZWQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgICAgICAgICBjb25zdCByZW1vdmVCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgICAgICAgICByZW1vdmVCdG4uaWQgPSBgYnRuLSR7dGFzay5uYW1lfWA7XG4gICAgICAgICAgICAgICAgcmVtb3ZlQnRuLnRleHRDb250ZW50ID0gJ1gnXG4gICAgICAgICAgICAgICAgcmVtb3ZlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBvblJlbW92ZVRhc2sodGFzayk7XG4gICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGxldCB0YXNrTmFtZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2gyJyk7XG4gICAgICAgIHRhc2tOYW1lLnRleHRDb250ZW50ID0gdGFzay5uYW1lO1xuICAgICAgICBuZXdEaXYuYXBwZW5kKGNoZWNrYm94LCB0YXNrTmFtZSwgcmVtb3ZlQnRuKTtcbiAgICAgICAgY29udGFpbmVyLmFwcGVuZENoaWxkKG5ld0Rpdik7XG4gICAgfX07XG5cblxuXG5cblxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/displayController.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _tasklists_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tasklists.js */ \"./src/tasklists.js\");\n/* harmony import */ var _displayController_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./displayController.js */ \"./src/displayController.js\");\n/* harmony import */ var _taskForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./taskForm.js */ \"./src/taskForm.js\");\n\n\n\n\nconst taskListsManager = new _tasklists_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"]();\ntaskListsManager.addTaskList(\"Default\");\nlet activeList = taskListsManager.taskLists[0];\n\nconsole.log(taskListsManager.taskLists);\n\nrenderActiveTasks();\n\n\n(0,_displayController_js__WEBPACK_IMPORTED_MODULE_1__.bindNewTaskListBtn)((listName) => {\n    taskListsManager.addTaskList(listName);\n    activeList = taskListsManager.taskLists.at(-1);\n    (0,_displayController_js__WEBPACK_IMPORTED_MODULE_1__.populateTasks)(activeList.getTasks());\n    (0,_displayController_js__WEBPACK_IMPORTED_MODULE_1__.populateTaskLists)(taskListsManager.taskLists, (selectedList) => {\n        activeList = selectedList\n        renderActiveTasks();\n    });\n})\n\n\n;(0,_taskForm_js__WEBPACK_IMPORTED_MODULE_2__.initTaskForm)((taskData) => {\n    if(!activeList) return;\n    activeList.addTask(taskData.name, taskData.description, taskData.dueDate, taskData.priority);\n    renderActiveTasks();\n});\n\nfunction renderActiveTasks() {\n    (0,_displayController_js__WEBPACK_IMPORTED_MODULE_1__.populateTasks)(activeList.getTasks(), (taskToRemove) => {\n        activeList.removeTask(taskToRemove);\n        renderActiveTasks();\n    });\n}\n\n\n\n\n\n\n    \n\n\n\n\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUF1QztBQUNxRDtBQUNqRDs7QUFFM0MsNkJBQTZCLHFEQUFTO0FBQ3RDO0FBQ0E7O0FBRUE7O0FBRUE7OztBQUdBLHlFQUFrQjtBQUNsQjtBQUNBO0FBQ0EsSUFBSSxvRUFBYTtBQUNqQixJQUFJLHdFQUFpQjtBQUNyQjtBQUNBO0FBQ0EsS0FBSztBQUNMLENBQUM7OztBQUdELDJEQUFZO0FBQ1o7QUFDQTtBQUNBO0FBQ0EsQ0FBQzs7QUFFRDtBQUNBLElBQUksb0VBQWE7QUFDakI7QUFDQTtBQUNBLEtBQUs7QUFDTDs7Ozs7OztBQU9BIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG8tZG8tbGlzdC8uL3NyYy9pbmRleC5qcz9kOGRkIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBUYXNrTGlzdHMgZnJvbSBcIi4vdGFza2xpc3RzLmpzXCI7XG5pbXBvcnQge3BvcHVsYXRlVGFza0xpc3RzLCBiaW5kTmV3VGFza0xpc3RCdG4sIHBvcHVsYXRlVGFza3N9IGZyb20gJy4vZGlzcGxheUNvbnRyb2xsZXIuanMnO1xuaW1wb3J0IHtpbml0VGFza0Zvcm19IGZyb20gXCIuL3Rhc2tGb3JtLmpzXCI7XG5cbmNvbnN0IHRhc2tMaXN0c01hbmFnZXIgPSBuZXcgVGFza0xpc3RzKCk7XG50YXNrTGlzdHNNYW5hZ2VyLmFkZFRhc2tMaXN0KFwiRGVmYXVsdFwiKTtcbmxldCBhY3RpdmVMaXN0ID0gdGFza0xpc3RzTWFuYWdlci50YXNrTGlzdHNbMF07XG5cbmNvbnNvbGUubG9nKHRhc2tMaXN0c01hbmFnZXIudGFza0xpc3RzKTtcblxucmVuZGVyQWN0aXZlVGFza3MoKTtcblxuXG5iaW5kTmV3VGFza0xpc3RCdG4oKGxpc3ROYW1lKSA9PiB7XG4gICAgdGFza0xpc3RzTWFuYWdlci5hZGRUYXNrTGlzdChsaXN0TmFtZSk7XG4gICAgYWN0aXZlTGlzdCA9IHRhc2tMaXN0c01hbmFnZXIudGFza0xpc3RzLmF0KC0xKTtcbiAgICBwb3B1bGF0ZVRhc2tzKGFjdGl2ZUxpc3QuZ2V0VGFza3MoKSk7XG4gICAgcG9wdWxhdGVUYXNrTGlzdHModGFza0xpc3RzTWFuYWdlci50YXNrTGlzdHMsIChzZWxlY3RlZExpc3QpID0+IHtcbiAgICAgICAgYWN0aXZlTGlzdCA9IHNlbGVjdGVkTGlzdFxuICAgICAgICByZW5kZXJBY3RpdmVUYXNrcygpO1xuICAgIH0pO1xufSlcblxuXG5pbml0VGFza0Zvcm0oKHRhc2tEYXRhKSA9PiB7XG4gICAgaWYoIWFjdGl2ZUxpc3QpIHJldHVybjtcbiAgICBhY3RpdmVMaXN0LmFkZFRhc2sodGFza0RhdGEubmFtZSwgdGFza0RhdGEuZGVzY3JpcHRpb24sIHRhc2tEYXRhLmR1ZURhdGUsIHRhc2tEYXRhLnByaW9yaXR5KTtcbiAgICByZW5kZXJBY3RpdmVUYXNrcygpO1xufSk7XG5cbmZ1bmN0aW9uIHJlbmRlckFjdGl2ZVRhc2tzKCkge1xuICAgIHBvcHVsYXRlVGFza3MoYWN0aXZlTGlzdC5nZXRUYXNrcygpLCAodGFza1RvUmVtb3ZlKSA9PiB7XG4gICAgICAgIGFjdGl2ZUxpc3QucmVtb3ZlVGFzayh0YXNrVG9SZW1vdmUpO1xuICAgICAgICByZW5kZXJBY3RpdmVUYXNrcygpO1xuICAgIH0pO1xufVxuXG5cblxuXG5cblxuICAgIFxuXG5cblxuXG5cbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/task.js"
/*!*********************!*\
  !*** ./src/task.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nclass Task {\n    constructor(name, description, dueDate, priority) {\n        this.name = name;\n        this.description = description;\n        this.dueDate = dueDate;\n        this.priority = priority;\n        this.completed = false;\n    }\n\n    toggleCompleted() {\n        this.completed = !this.completed;\n    }\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Task);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvdGFzay5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxpRUFBZSxJQUFJIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG8tZG8tbGlzdC8uL3NyYy90YXNrLmpzP2FlM2EiXSwic291cmNlc0NvbnRlbnQiOlsiY2xhc3MgVGFzayB7XG4gICAgY29uc3RydWN0b3IobmFtZSwgZGVzY3JpcHRpb24sIGR1ZURhdGUsIHByaW9yaXR5KSB7XG4gICAgICAgIHRoaXMubmFtZSA9IG5hbWU7XG4gICAgICAgIHRoaXMuZGVzY3JpcHRpb24gPSBkZXNjcmlwdGlvbjtcbiAgICAgICAgdGhpcy5kdWVEYXRlID0gZHVlRGF0ZTtcbiAgICAgICAgdGhpcy5wcmlvcml0eSA9IHByaW9yaXR5O1xuICAgICAgICB0aGlzLmNvbXBsZXRlZCA9IGZhbHNlO1xuICAgIH1cblxuICAgIHRvZ2dsZUNvbXBsZXRlZCgpIHtcbiAgICAgICAgdGhpcy5jb21wbGV0ZWQgPSAhdGhpcy5jb21wbGV0ZWQ7XG4gICAgfVxufTtcblxuZXhwb3J0IGRlZmF1bHQgVGFzazsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/task.js\n\n}");

/***/ },

/***/ "./src/taskForm.js"
/*!*************************!*\
  !*** ./src/taskForm.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   initTaskForm: () => (/* binding */ initTaskForm)\n/* harmony export */ });\n// taskForm.js\nfunction initTaskForm(onSubmitCallback) {\n  const dialog = document.getElementById('formDialog');\n  const taskForm = dialog.querySelector('form');\n  const newTaskBtn = document.getElementById('newTaskBtn');\n  const closeTaskBtn = document.getElementById('closeBtn');\n\n  newTaskBtn.addEventListener('click', () => dialog.showModal());\n  closeTaskBtn.addEventListener('click', () => dialog.close());\n\n  taskForm.addEventListener('submit', (event) => {\n    event.preventDefault();\n    \n    const formData = new FormData(taskForm);\n    const data = Object.fromEntries(formData.entries());\n    \n    // Pass the data to whatever function needs it\n    if (onSubmitCallback) {\n      onSubmitCallback(data);\n    }\n\n    taskForm.reset();\n    dialog.close();\n  });\n}\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvdGFza0Zvcm0uanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFBO0FBQ087QUFDUDtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSxHQUFHO0FBQ0giLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90by1kby1saXN0Ly4vc3JjL3Rhc2tGb3JtLmpzPzViM2QiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gdGFza0Zvcm0uanNcbmV4cG9ydCBmdW5jdGlvbiBpbml0VGFza0Zvcm0ob25TdWJtaXRDYWxsYmFjaykge1xuICBjb25zdCBkaWFsb2cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZm9ybURpYWxvZycpO1xuICBjb25zdCB0YXNrRm9ybSA9IGRpYWxvZy5xdWVyeVNlbGVjdG9yKCdmb3JtJyk7XG4gIGNvbnN0IG5ld1Rhc2tCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbmV3VGFza0J0bicpO1xuICBjb25zdCBjbG9zZVRhc2tCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2xvc2VCdG4nKTtcblxuICBuZXdUYXNrQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gZGlhbG9nLnNob3dNb2RhbCgpKTtcbiAgY2xvc2VUYXNrQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gZGlhbG9nLmNsb3NlKCkpO1xuXG4gIHRhc2tGb3JtLmFkZEV2ZW50TGlzdGVuZXIoJ3N1Ym1pdCcsIChldmVudCkgPT4ge1xuICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgXG4gICAgY29uc3QgZm9ybURhdGEgPSBuZXcgRm9ybURhdGEodGFza0Zvcm0pO1xuICAgIGNvbnN0IGRhdGEgPSBPYmplY3QuZnJvbUVudHJpZXMoZm9ybURhdGEuZW50cmllcygpKTtcbiAgICBcbiAgICAvLyBQYXNzIHRoZSBkYXRhIHRvIHdoYXRldmVyIGZ1bmN0aW9uIG5lZWRzIGl0XG4gICAgaWYgKG9uU3VibWl0Q2FsbGJhY2spIHtcbiAgICAgIG9uU3VibWl0Q2FsbGJhY2soZGF0YSk7XG4gICAgfVxuXG4gICAgdGFza0Zvcm0ucmVzZXQoKTtcbiAgICBkaWFsb2cuY2xvc2UoKTtcbiAgfSk7XG59XG5cbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/taskForm.js\n\n}");

/***/ },

/***/ "./src/tasklist.js"
/*!*************************!*\
  !*** ./src/tasklist.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _task_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./task.js */ \"./src/task.js\");\n\n\n\n\nclass TaskList {\n    constructor(name) {\n        this.name = name;\n        this.tasks = [];\n    }\n\n    getTask(task) {\n        return this.tasks.find((t) => t === task);\n    }\n\n    addTask(name, description, dueDate, priority) {\n        const task = new _task_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"](name, description, dueDate, priority)\n        this.tasks.unshift(task);\n    }\n        \n    removeTask(task) {\n        this.tasks.splice(this.tasks.indexOf(task), 1);\n    }\n\n    getTasks() {\n        return this.tasks;\n    }\n\n\n    \n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TaskList);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvdGFza2xpc3QuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBNEI7Ozs7QUFJNUI7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQSx5QkFBeUIsZ0RBQUk7QUFDN0I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTs7QUFFQSxpRUFBZSxRIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG8tZG8tbGlzdC8uL3NyYy90YXNrbGlzdC5qcz9lOWQ0Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBUYXNrIGZyb20gXCIuL3Rhc2suanNcIlxuXG5cblxuY2xhc3MgVGFza0xpc3Qge1xuICAgIGNvbnN0cnVjdG9yKG5hbWUpIHtcbiAgICAgICAgdGhpcy5uYW1lID0gbmFtZTtcbiAgICAgICAgdGhpcy50YXNrcyA9IFtdO1xuICAgIH1cblxuICAgIGdldFRhc2sodGFzaykge1xuICAgICAgICByZXR1cm4gdGhpcy50YXNrcy5maW5kKCh0KSA9PiB0ID09PSB0YXNrKTtcbiAgICB9XG5cbiAgICBhZGRUYXNrKG5hbWUsIGRlc2NyaXB0aW9uLCBkdWVEYXRlLCBwcmlvcml0eSkge1xuICAgICAgICBjb25zdCB0YXNrID0gbmV3IFRhc2sobmFtZSwgZGVzY3JpcHRpb24sIGR1ZURhdGUsIHByaW9yaXR5KVxuICAgICAgICB0aGlzLnRhc2tzLnVuc2hpZnQodGFzayk7XG4gICAgfVxuICAgICAgICBcbiAgICByZW1vdmVUYXNrKHRhc2spIHtcbiAgICAgICAgdGhpcy50YXNrcy5zcGxpY2UodGhpcy50YXNrcy5pbmRleE9mKHRhc2spLCAxKTtcbiAgICB9XG5cbiAgICBnZXRUYXNrcygpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMudGFza3M7XG4gICAgfVxuXG5cbiAgICBcbn07XG5cbmV4cG9ydCBkZWZhdWx0IFRhc2tMaXN0Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/tasklist.js\n\n}");

/***/ },

/***/ "./src/tasklists.js"
/*!**************************!*\
  !*** ./src/tasklists.js ***!
  \**************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _tasklist_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tasklist.js */ \"./src/tasklist.js\");\n\n\n\nclass TaskLists {\n    constructor() {\n        this.taskLists = []\n    }\n\n    getTaskList(tasklist) {\n        return this.taskLists.find((t) => t === tasklist);\n    }\n\n    getTaskLists() {\n        return this.taskLists\n    }\n\n    addTaskList(taskList) {\n        this.taskLists.push(new _tasklist_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"](taskList));\n    }\n\n    removeTaskList(taskList) {\n        this.tasks.splice(this.taskLists.indexOf(taskList), 1);\n    }\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TaskLists);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvdGFza2xpc3RzLmpzIiwibWFwcGluZ3MiOiI7Ozs7O0FBQXFDOzs7QUFHckM7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLGdDQUFnQyxvREFBUTtBQUN4Qzs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxpRUFBZSxTIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG8tZG8tbGlzdC8uL3NyYy90YXNrbGlzdHMuanM/OTQ3YyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgVGFza0xpc3QgZnJvbSBcIi4vdGFza2xpc3QuanNcIjtcblxuXG5jbGFzcyBUYXNrTGlzdHMge1xuICAgIGNvbnN0cnVjdG9yKCkge1xuICAgICAgICB0aGlzLnRhc2tMaXN0cyA9IFtdXG4gICAgfVxuXG4gICAgZ2V0VGFza0xpc3QodGFza2xpc3QpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMudGFza0xpc3RzLmZpbmQoKHQpID0+IHQgPT09IHRhc2tsaXN0KTtcbiAgICB9XG5cbiAgICBnZXRUYXNrTGlzdHMoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLnRhc2tMaXN0c1xuICAgIH1cblxuICAgIGFkZFRhc2tMaXN0KHRhc2tMaXN0KSB7XG4gICAgICAgIHRoaXMudGFza0xpc3RzLnB1c2gobmV3IFRhc2tMaXN0KHRhc2tMaXN0KSk7XG4gICAgfVxuXG4gICAgcmVtb3ZlVGFza0xpc3QodGFza0xpc3QpIHtcbiAgICAgICAgdGhpcy50YXNrcy5zcGxpY2UodGhpcy50YXNrTGlzdHMuaW5kZXhPZih0YXNrTGlzdCksIDEpO1xuICAgIH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgVGFza0xpc3RzIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/tasklists.js\n\n}");

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ const __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	const cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	const module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ // define getter/value functions for harmony exports
/******/ __webpack_require__.d = (exports, definition) => {
/******/ 	for(var key in definition) {
/******/ 		if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 			Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 		}
/******/ 	}
/******/ };
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ __webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => {
/******/ 	Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ };
/******/ 
/************************************************************************/
/******/ 
/******/ // startup
/******/ // Load entry module and return exports
/******/ // This entry module can't be inlined because the eval-source-map devtool is used.
/******/ let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 
