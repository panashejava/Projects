// ============================================
// TO-DO LIST APPLICATION
// All Functions Explained
// ============================================

// Get DOM Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const clearCompletedBtn = document.getElementById('clearCompleted');
const filterBtns = document.querySelectorAll('.filter-btn');

// Array to store todos
let todos = [];

// ============================================
// FUNCTION 1: Load todos from localStorage
// ============================================
function loadTodos() {
    // Check if there are saved todos in localStorage
    const savedTodos = localStorage.getItem('todos');
    
    // If exists, parse JSON and load into todos array
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
    }
    
    // Render the loaded todos
    renderTodos();
    updateTaskCount();
}

// ============================================
// FUNCTION 2: Save todos to localStorage
// ============================================
function saveTodos() {
    // Convert todos array to JSON string and save
    localStorage.setItem('todos', JSON.stringify(todos));
}

// ============================================
// FUNCTION 3: Add a new todo
// ============================================
function addTodo() {
    // Get the input value and trim whitespace
    const taskText = taskInput.value.trim();
    
    // Check if input is empty
    if (taskText === '') {
        alert('Please enter a task!');
        return; // Stop function if empty
    }
    
    // Create new todo object
    const newTodo = {
        id: Date.now(), // Unique ID using current timestamp
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    // Add to todos array
    todos.push(newTodo);
    
    // Clear input field
    taskInput.value = '';
    
    // Save to localStorage
    saveTodos();
    
    // Re-render the list
    renderTodos();
    updateTaskCount();
}

// ============================================
// FUNCTION 4: Delete a todo
// ============================================
function deleteTodo(todoId) {
    // Filter out the todo with matching ID
    todos = todos.filter(function(todo) {
        return todo.id !== todoId;
    });
    
    // Save changes
    saveTodos();
    
    // Re-render the list
    renderTodos();
    updateTaskCount();
}

// ============================================
// FUNCTION 5: Toggle todo completion status
// ============================================
function toggleTodo(todoId) {
    // Find the todo by ID
    const todo = todos.find(function(todo) {
        return todo.id === todoId;
    });
    
    // If found, flip the completed status
    if (todo) {
        todo.completed = !todo.completed;
    }
    
    // Save changes
    saveTodos();
    
    // Re-render the list
    renderTodos();
    updateTaskCount();
}

// ============================================
// FUNCTION 6: Clear all completed todos
// ============================================
function clearCompleted() {
    // Keep only todos that are NOT completed
    todos = todos.filter(function(todo) {
        return todo.completed === false;
    });
    
    // Save changes
    saveTodos();
    
    // Re-render the list
    renderTodos();
    updateTaskCount();
}

// ============================================
// FUNCTION 7: Update task count display
// ============================================
function updateTaskCount() {
    // Count only incomplete tasks
    const remainingTasks = todos.filter(function(todo) {
        return todo.completed === false;
    }).length;
    
    // Update the text (handle singular/plural)
    if (remainingTasks === 1) {
        taskCount.textContent = '1 task remaining';
    } else {
        taskCount.textContent = remainingTasks + ' tasks remaining';
    }
}

// ============================================
// FUNCTION 8: Render todos to the DOM
// ============================================
function renderTodos() {
    // Clear current list
    taskList.innerHTML = '';
    
    // Check if there are any todos
    if (todos.length === 0) {
        // Show empty state message
        taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <p>No tasks yet! Add one above.</p>
            </div>
        `;
        return;
    }
    
    // Loop through each todo and create HTML
    todos.forEach(function(todo) {
        // Create list item element
        const li = document.createElement('li');
        li.className = 'task-item';
        li.setAttribute('data-id', todo.id);
        
        // Add 'completed' class if task is done
        if (todo.completed) {
            li.classList.add('completed');
        }
        
        // Create checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = todo.completed;
        
        // Create text span
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = todo.text;
        
        // Create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        
        // Add event listeners
        checkbox.addEventListener('change', function() {
            toggleTodo(todo.id);
        });
        
        deleteBtn.addEventListener('click', function() {
            deleteTodo(todo.id);
        });
        
        // Assemble the elements
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        
        // Add to the list
        taskList.appendChild(li);
    });
}

// ============================================
// FUNCTION 9: Filter todos (All/Active/Completed)
// ============================================
function filterTodos(filterType) {
    // Get all filter buttons
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Remove 'active' class from all buttons
    buttons.forEach(function(btn) {
        btn.classList.remove('active');
    });
    
    // Add 'active' class to clicked button
    event.target.classList.add('active');
    
    // Filter the todos based on type
    let filteredTodos;
    
    if (filterType === 'all') {
        filteredTodos = todos;
    } else if (filterType === 'active') {
        filteredTodos = todos.filter(function(todo) {
            return todo.completed === false;
        });
    } else if (filterType === 'completed') {
        filteredTodos = todos.filter(function(todo) {
            return todo.completed === true;
        });
    }
    
    // Render filtered todos
    renderFilteredTodos(filteredTodos);
}

// ============================================
// FUNCTION 10: Render filtered todos
// ============================================
function renderFilteredTodos(filteredTodos) {
    // Clear current list
    taskList.innerHTML = '';
    
    // Check if there are any filtered todos
    if (filteredTodos.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <p>No ${event.target.textContent.toLowerCase()} tasks</p>
            </div>
        `;
        return;
    }
    
    // Loop through filtered todos
    filteredTodos.forEach(function(todo) {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.setAttribute('data-id', todo.id);
        
        if (todo.completed) {
            li.classList.add('completed');
        }
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = todo.completed;
        
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = todo.text;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        
        checkbox.addEventListener('change', function() {
            toggleTodo(todo.id);
        });
        
        deleteBtn.addEventListener('click', function() {
            deleteTodo(todo.id);
        });
        
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// ============================================
// FUNCTION 11: Initialize the app
// ============================================
function init() {
    // Load saved todos when page loads
    loadTodos();
    
    // Add event listener to Add button
    addBtn.addEventListener('click', addTodo);
    
    // Add event listener for Enter key
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTodo();
        }
    });
    
    // Add event listener to Clear Completed button
    clearCompletedBtn.addEventListener('click', clearCompleted);
    
    // Add event listeners to filter buttons
    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const filterType = btn.getAttribute('data-filter');
            filterTodos(filterType);
        });
    });
}

// ============================================
// START THE APP
// ============================================
// Run init function when DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);