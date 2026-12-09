/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _tasklist_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tasklist.js */ \"./src/tasklist.js\");\n/* harmony import */ var _taskForm_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./taskForm.js */ \"./src/taskForm.js\");\n/* harmony import */ var _task_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./task.js */ \"./src/task.js\");\n\n\n\nconst container = document.querySelector('.container');\n\nconst taskList = new _tasklist_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"]();\ntaskList.setTask('washing', 'wash laundry', '12/11/26', 'high');\ntaskList.setTask('sweeping', 'sweep floors', '10/11/26', 'low');\n\n\n\n\nfunction populateTasks() {\n    const list = taskList.getTasks();\n    container.textContent = \"\";\n    for(const task of list) {\n        let newDiv = document.createElement('div');\n        newDiv.id = task.name\n        newDiv.className = 'taskCard'\n\n        const checkbox = document.createElement('input');\n        checkbox.type = 'checkbox';\n        checkbox.id = `completed-${task.name}`\n        checkbox.className = 'completed';\n\n        const label = document.createElement('label');\n        label.htmlFor = `completed-${task.name}`\n        label.textContent = 'Completed:';\n\n        checkbox.addEventListener('change', (event) => {\n                if(event.target.checked) {\n                    task.toggleCompleted();\n                    console.log(task.completed);\n                }\n                else {\n                    task.toggleCompleted();\n                    console.log(task.completed);\n                }\n        });\n\n        const removeBtn = document.createElement('button');\n        removeBtn.id = `btn-${task.name}`;\n        removeBtn.textContent = 'X'\n        removeBtn.addEventListener('click', (event) => {\n           removeBtn.parentElement?.remove();\n           taskList.removeTask(task.name);\n           console.log(taskList);\n        });\n\n        let taskName = document.createElement('h2');\n        taskName.textContent = task.name;\n        newDiv.append(checkbox, taskName, removeBtn);\n        container.appendChild(newDiv);\n    }\n};\n\npopulateTasks();\n\n\nfunction newTask(taskData) {\n    taskList.setTask(taskData.name, taskData.description, taskData.dueDate, taskData.priority);\n    populateTasks();\n}\n\n;(0,_taskForm_js__WEBPACK_IMPORTED_MODULE_1__.initTaskForm)(newTask);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFxQztBQUNLO0FBQ2I7QUFDN0I7O0FBRUEscUJBQXFCLG9EQUFRO0FBQzdCO0FBQ0E7Ozs7O0FBS0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLG1DQUFtQyxVQUFVO0FBQzdDOztBQUVBO0FBQ0EscUNBQXFDLFVBQVU7QUFDL0M7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUzs7QUFFVDtBQUNBLDhCQUE4QixVQUFVO0FBQ3hDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTOztBQUVUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTs7O0FBR0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsMkRBQVkiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90by1kby1saXN0Ly4vc3JjL2luZGV4LmpzP2Q4ZGQiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFRhc2tMaXN0IGZyb20gXCIuL3Rhc2tsaXN0LmpzXCI7XG5pbXBvcnQge2luaXRUYXNrRm9ybX0gZnJvbSBcIi4vdGFza0Zvcm0uanNcIlxuaW1wb3J0IFRhc2sgZnJvbSBcIi4vdGFzay5qc1wiO1xuY29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmNvbnRhaW5lcicpO1xuXG5jb25zdCB0YXNrTGlzdCA9IG5ldyBUYXNrTGlzdCgpO1xudGFza0xpc3Quc2V0VGFzaygnd2FzaGluZycsICd3YXNoIGxhdW5kcnknLCAnMTIvMTEvMjYnLCAnaGlnaCcpO1xudGFza0xpc3Quc2V0VGFzaygnc3dlZXBpbmcnLCAnc3dlZXAgZmxvb3JzJywgJzEwLzExLzI2JywgJ2xvdycpO1xuXG5cblxuXG5mdW5jdGlvbiBwb3B1bGF0ZVRhc2tzKCkge1xuICAgIGNvbnN0IGxpc3QgPSB0YXNrTGlzdC5nZXRUYXNrcygpO1xuICAgIGNvbnRhaW5lci50ZXh0Q29udGVudCA9IFwiXCI7XG4gICAgZm9yKGNvbnN0IHRhc2sgb2YgbGlzdCkge1xuICAgICAgICBsZXQgbmV3RGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIG5ld0Rpdi5pZCA9IHRhc2submFtZVxuICAgICAgICBuZXdEaXYuY2xhc3NOYW1lID0gJ3Rhc2tDYXJkJ1xuXG4gICAgICAgIGNvbnN0IGNoZWNrYm94ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcbiAgICAgICAgY2hlY2tib3gudHlwZSA9ICdjaGVja2JveCc7XG4gICAgICAgIGNoZWNrYm94LmlkID0gYGNvbXBsZXRlZC0ke3Rhc2submFtZX1gXG4gICAgICAgIGNoZWNrYm94LmNsYXNzTmFtZSA9ICdjb21wbGV0ZWQnO1xuXG4gICAgICAgIGNvbnN0IGxhYmVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnbGFiZWwnKTtcbiAgICAgICAgbGFiZWwuaHRtbEZvciA9IGBjb21wbGV0ZWQtJHt0YXNrLm5hbWV9YFxuICAgICAgICBsYWJlbC50ZXh0Q29udGVudCA9ICdDb21wbGV0ZWQ6JztcblxuICAgICAgICBjaGVja2JveC5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoZXZlbnQpID0+IHtcbiAgICAgICAgICAgICAgICBpZihldmVudC50YXJnZXQuY2hlY2tlZCkge1xuICAgICAgICAgICAgICAgICAgICB0YXNrLnRvZ2dsZUNvbXBsZXRlZCgpO1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyh0YXNrLmNvbXBsZXRlZCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0YXNrLnRvZ2dsZUNvbXBsZXRlZCgpO1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyh0YXNrLmNvbXBsZXRlZCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCByZW1vdmVCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgcmVtb3ZlQnRuLmlkID0gYGJ0bi0ke3Rhc2submFtZX1gO1xuICAgICAgICByZW1vdmVCdG4udGV4dENvbnRlbnQgPSAnWCdcbiAgICAgICAgcmVtb3ZlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgIHJlbW92ZUJ0bi5wYXJlbnRFbGVtZW50Py5yZW1vdmUoKTtcbiAgICAgICAgICAgdGFza0xpc3QucmVtb3ZlVGFzayh0YXNrLm5hbWUpO1xuICAgICAgICAgICBjb25zb2xlLmxvZyh0YXNrTGlzdCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGxldCB0YXNrTmFtZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2gyJyk7XG4gICAgICAgIHRhc2tOYW1lLnRleHRDb250ZW50ID0gdGFzay5uYW1lO1xuICAgICAgICBuZXdEaXYuYXBwZW5kKGNoZWNrYm94LCB0YXNrTmFtZSwgcmVtb3ZlQnRuKTtcbiAgICAgICAgY29udGFpbmVyLmFwcGVuZENoaWxkKG5ld0Rpdik7XG4gICAgfVxufTtcblxucG9wdWxhdGVUYXNrcygpO1xuXG5cbmZ1bmN0aW9uIG5ld1Rhc2sodGFza0RhdGEpIHtcbiAgICB0YXNrTGlzdC5zZXRUYXNrKHRhc2tEYXRhLm5hbWUsIHRhc2tEYXRhLmRlc2NyaXB0aW9uLCB0YXNrRGF0YS5kdWVEYXRlLCB0YXNrRGF0YS5wcmlvcml0eSk7XG4gICAgcG9wdWxhdGVUYXNrcygpO1xufVxuXG5pbml0VGFza0Zvcm0obmV3VGFzayk7Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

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

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _task_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./task.js */ \"./src/task.js\");\n\n\n\n\nclass TaskList {\n    constructor() {\n        this.tasks = [];\n    }\n\n    getTask(task) {\n        return this.tasks.find((t) => t === task);\n    }\n\n    setTask(name, description, dueDate, priority) {\n        this.tasks.push(new _task_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"](name, description, dueDate, priority));\n    }\n\n    getTasks() {\n        return this.tasks;\n    }\n    \n    removeTask(task) {\n        this.tasks.splice(this.tasks.indexOf(task), 1);\n    }\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TaskList);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvdGFza2xpc3QuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBNEI7Ozs7QUFJNUI7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0EsNEJBQTRCLGdEQUFJO0FBQ2hDOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsaUVBQWUsUSIsInNvdXJjZXMiOlsid2VicGFjazovL3RvLWRvLWxpc3QvLi9zcmMvdGFza2xpc3QuanM/ZTlkNCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgVGFzayBmcm9tIFwiLi90YXNrLmpzXCJcblxuXG5cbmNsYXNzIFRhc2tMaXN0IHtcbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgdGhpcy50YXNrcyA9IFtdO1xuICAgIH1cblxuICAgIGdldFRhc2sodGFzaykge1xuICAgICAgICByZXR1cm4gdGhpcy50YXNrcy5maW5kKCh0KSA9PiB0ID09PSB0YXNrKTtcbiAgICB9XG5cbiAgICBzZXRUYXNrKG5hbWUsIGRlc2NyaXB0aW9uLCBkdWVEYXRlLCBwcmlvcml0eSkge1xuICAgICAgICB0aGlzLnRhc2tzLnB1c2gobmV3IFRhc2sobmFtZSwgZGVzY3JpcHRpb24sIGR1ZURhdGUsIHByaW9yaXR5KSk7XG4gICAgfVxuXG4gICAgZ2V0VGFza3MoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLnRhc2tzO1xuICAgIH1cbiAgICBcbiAgICByZW1vdmVUYXNrKHRhc2spIHtcbiAgICAgICAgdGhpcy50YXNrcy5zcGxpY2UodGhpcy50YXNrcy5pbmRleE9mKHRhc2spLCAxKTtcbiAgICB9XG59O1xuXG5leHBvcnQgZGVmYXVsdCBUYXNrTGlzdCJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/tasklist.js\n\n}");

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
