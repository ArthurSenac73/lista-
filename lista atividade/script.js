let input = document.getElementById("movieInput");
let addBtn = document.getElementById("addBtn");
let movieList = document.getElementById("movieList");
let movieCount = document.getElementById("movieCount");
let darkModeBtn = document.getElementById("darkMode");
let clearAllBtn = document.getElementById("clearAll");

let count = 0;

function updateCount() {
    movieCount.innerText = count;
}

addBtn.addEventListener("click", function() {

    if (input.value === "") {
        alert("Digite um filme");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = input.value;

    let watchBtn = document.createElement("button");
    watchBtn.innerText = "Assistido";
    watchBtn.classList.add("watch-btn");

    watchBtn.addEventListener("click", function() {
        span.innerText = span.innerText + " ✔";
        watchBtn.remove();
    });

    let removeBtn = document.createElement("button");
    removeBtn.innerText = "Remover";
    removeBtn.classList.add("remove-btn");

    removeBtn.addEventListener("click", function() {
        li.remove();
        count--;
        updateCount();
    });

    li.appendChild(span);
    li.appendChild(watchBtn);
    li.appendChild(removeBtn);

    movieList.appendChild(li);

    count++;
    updateCount();

    input.value = "";
});

darkModeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
});

clearAllBtn.addEventListener("click", function() {
    movieList.innerHTML = "";
    count = 0;
    updateCount();
});