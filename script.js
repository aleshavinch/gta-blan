function openTab(tabName) {
    var i, tabcontent;
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    document.getElementById(tabName).style.display = "block";
}

let tasks = { 
    main: [], // {name, priority} 
    extra: [], 
    fun: [] 
};

function addTask() {
    let category = prompt("Категория (main/extra/fun):");
    let name = prompt("Название задачи:");
    let priority = prompt("Приоритет (red/ yellow/green):");
    if(category && name) {
        tasks[category].push({name, priority});
        renderTasks();
        renderMapMarkers();
    }
}

function renderTasks() {
    function renderList(list, id) {
        document.getElementById(id).innerHTML = list.map(t => {
            let color = t.priority || '';
            return '<li style="color:'+color+'">'+t.name+'</li>';
        }).join('');
    }
    renderList(tasks.main, 'main-tasks');
    renderList(tasks.extra, 'extra-tasks');
    renderList(tasks.fun, 'fun-tasks');
}

function renderMapMarkers() {
    document.querySelectorAll('.map-marker').forEach(marker => marker.remove());
    const container = document.querySelector('.map-container');
    function createMarker(task, category, top, left) {
        let div = document.createElement('div');
        div.className = 'map-marker ' + category;
        div.style.top = top+'px';
        div.style.left = left+'px';
        div.innerText = category==='main' ? task.name.toUpperCase() :
                        category==='extra' ? task.name.toLowerCase() : '?';
        div.style.background = task.priority || 'gray';
        div.onclick = () => alert('Задача: ' + task.name);
        container.appendChild(div);
    }
    // Генерируем маркеры с позиции по сетке
    let top = 50;
    tasks.main.forEach(t => { createMarker(t,'main',top,100); top+=40; });
    top = 50;
    tasks.extra.forEach(t => { createMarker(t,'extra',top,250); top+=40; });
    top = 50;
    tasks.fun.forEach(t => { createMarker(t,'fun',top,400); top+=40; });
}

renderTasks();
renderMapMarkers();
