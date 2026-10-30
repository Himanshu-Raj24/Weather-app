const apiKey = "e45b3089d36ad0672bfca8184c476803";

// Weather Function
async function getWeather() {

    const city = document.getElementById("city").value;

    if(city === ""){
        alert("Please enter city name");
        return;
    }

    try{

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if(data.cod !== 200){
            document.getElementById("weatherResult").innerHTML =
                "City not found";
            return;
        }

        document.getElementById("weatherResult").innerHTML = `
            <h3>${data.name}</h3>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
        `;

    }
    catch(error){
        document.getElementById("weatherResult").innerHTML =
            "Error fetching weather data";
    }
}

// Todo List Functionality

let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask(){

    const taskInput =
        document.getElementById("taskInput");

    const task = taskInput.value.trim();

    if(task === ""){
        alert("Enter a task");
        return;
    }

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    taskInput.value = "";

    displayTasks();
}

function displayTasks(){

    const taskList =
        document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li =
            document.createElement("li");

        li.innerHTML = `
            ${task}
            <button class="deleteBtn"
            onclick="deleteTask(${index})">
            Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

function deleteTask(index){

    tasks.splice(index,1);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTasks();
}