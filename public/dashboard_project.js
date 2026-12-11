//This finds the form on the webpage and assigns it to a variable so javascript can use it
const form = document.getElementById('user-form');

//This finds the profile card elements in the HTML script and assigns them to variables so javascript can use them
const displayName = document.getElementById('display-name');
const displayEmail = document.getElementById('display-email');
const displayColor = document.getElementById('display-color');
const displayAnimal = document.getElementById('display-animal');

//This creates the closure
function createProfile() {
    let profile = {
        name: ' ',
        email: ' ',
        color: ' ',
        animal: ' '
    };
    return function(name, email, color, animal) {
        profile.name = name;
        profile.email = email;
        profile.color = color;
        profile.animal = animal;

        return profile;
    };
}

//This stores the profile info without using the global profile variable
const updateProfile = createProfile();

//This will run the function when the user submits the form
form.addEventListener('submit', event => {
    event.preventDefault();

    //This retrieves the input vales from the user and the "trim()" removes any unnecessary spaces the user may have inputted
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const color = document.getElementById('color').value.trim();
    const animal = document.getElementById('animal').value.trim();


    //This is an alert message that appears if the user does not input a name or does not include an @ symbol in the email address
    if (!name || !email.includes('@')) {
        alert('Please enter a valid name and email!');
        return;
    }

    //Update the profile info
    const profile = updateProfile(name, email, color, animal);

    //This displays the user's information on the profile card
    displayName.textContent = profile.name;
    displayEmail.textContent = profile.email;
    displayColor.textContent = profile.color;
    displayAnimal.textContent = profile.animal;

    alert('Your profile information is updated!');
});


//This finds the greeting element in the HTML
const greetingMessage = document.getElementById('greeting-message');

//This retrieves the greeting from the Express server
async function getGreeting() {

    try {
        const response = await fetch('/api/message');

        if (!response.ok) {
            throw new Error('Failed to retrieve greeting.');
        }

        const data = await response.json();

        greetingMessage.textContent = data.message;

    } catch (error) {
        console.error('Error retrieving greeting:', error);
        greetingMessage.textContent = 'Unable to load greeting.';
    }
}

//Loads the greeting when the page opens
getGreeting();



//This finds the to-do list elements in the HTML
const todoInput = document.getElementById('todo-input');
const addTodo = document.getElementById('add-todo');
const sortTodos = document.getElementById('sort-todos');
const todoList = document.getElementById('todo-list');
const todoStatus = document.getElementById('todo-status');

//This array stores the items retrieved from the server
let todos = [];

//Displays the list
function displayTodos(list = todos) {
    todoList.innerHTML = '';

    list.forEach(function(todo) {
        const listItem = document.createElement('li');

        listItem.textContent = todo.task;

        todoList.appendChild(listItem);
    });
}

//GET request will retrieve tasks from the Express server
async function getTodos() {

    todoStatus.textContent = 'Loading tasks...';

    try {
        const response = await fetch('/api/items');

        if (!response.ok) {
            throw new Error('Failed to retrieve tasks.');
        }

        todos = await response.json();

        displayTodos();

        if (todos.length === 0) {
            todoStatus.textContent = 'No tasks found. Add a task to get started!';
        } else {
            todoStatus.textContent = '';
        }

    } catch (error) {
        console.error('Error retrieving tasks:', error);
        todoStatus.textContent = 'Unable to load tasks. Please try again.';
    }
}

//POST request will send a new task to the Express server
addTodo.addEventListener('click', async function() {

    const task = todoInput.value.trim();

    if (!task) {
        alert('Please enter a task');
        return;
    }

    todoStatus.textContent = 'Adding task...';

    try {
        const response = await fetch('/api/items', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ task: task })
        });

        if (!response.ok) {
            throw new Error('Failed to add task.');
        }

        todoInput.value = '';

        //Retrieves the updated list from the server
        await getTodos();

    } catch (error) {
        console.error('Error adding task:', error);
        todoStatus.textContent = 'Unable to add task. Please try again.';
    }
});

//Sorts the list alphabetically
sortTodos.addEventListener('click', function() {

    todos.sort(function(a, b) {
        return a.task.localeCompare(b.task);
    });

    displayTodos();
});

//This finds the filter elements in the HTML
const filterInput = document.getElementById('filter-input');
const filterTodos = document.getElementById('filter-todos');

//This runs when the user clicks the "Filter Tasks" button
filterTodos.addEventListener('click', function() {

    const searchText = filterInput.value.trim().toLowerCase();

    const filteredTodos = todos.filter(function(todo) {
        return todo.task.toLowerCase().includes(searchText);
    });

    displayTodos(filteredTodos);

    if (filteredTodos.length === 0) {
        todoStatus.textContent = 'No matching tasks found.';
    } else {
        todoStatus.textContent = '';
    }
});

//Loads the tasks from the server when the page opens
getTodos();




//This finds the JSON buttons in the HTML
const saveJson = document.getElementById('save-json');
const loadJson = document.getElementById('load-json');

let savedJson = '';

//This saves the list as JSON
saveJson.addEventListener('click', function() {
    savedJson = JSON.stringify(todos);

    alert('The to-do list was saved as JSON.');
});

//This loads in the list from JSON
loadJson.addEventListener('click', function() {
    if (!savedJson) {
        alert('There is no saved to-do list.');
        return;
    }

    todos = JSON.parse(savedJson);

    displayTodos();

    alert('The to-do list was loaded from JSON.');
});



//This gets the user data into the HTML
const loadUsers = document.getElementById('load-users');
const userResults = document.getElementById('user-results');

//Fetches user data from the API
async function getUsers() {

    //loading message
    userResults.innerHTML = '<p>Loading data...</p>';

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch user data.");
        }

        //Converts the JSON response into a JavaScript object
        const users = await response.json();

        //error message
        if (users.length === 0) {
            userResults.textContent = "No results found.";
            return;
        }

        userResults.innerHTML = '';

        //This displays the users on the html page
        users.forEach(function(user) {

            const userCard = document.createElement('div');

            const userInfo = document.createElement('p');
            userInfo.innerHTML = `<strong>${user.name}</strong><br>Email: ${user.email}`;

            //Creates a button to view more user data
            const detailsButton = document.createElement('button');
            detailsButton.textContent = 'See Details';
            detailsButton.type = 'button';

            //Creates a section for the additional information
            const details = document.createElement('div');
            details.hidden = true;

            details.innerHTML = `
                <p>City: ${user.address.city}</p>
                <p>Phone: ${user.phone}</p>
                <p>Company: ${user.company.name}</p>
            `;

            //This shows the additional details
            detailsButton.addEventListener('click', function() {

                if (details.hidden) {
                    details.hidden = false;
                    detailsButton.textContent = 'Hide Details';
                } else {
                    details.hidden = true;
                    detailsButton.textContent = 'See Details';
                }

            });

            //Adds everything to the user card
            userCard.appendChild(userInfo);
            userCard.appendChild(detailsButton);
            userCard.appendChild(details);

            //Adds the user card to the webpage
            userResults.appendChild(userCard);

        });

    } catch (error) {
        console.error("Error fetching users:", error);

        userResults.textContent = "Unable to load user data. Please try again.";
    }
}

//This runs the function when the user clicks the button
loadUsers.addEventListener('click', getUsers);