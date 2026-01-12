console.log("Javascript connected");

let disPlay = document.getElementById("count");
let increBtn = document.querySelector(".increment");
let decreBtn = document.querySelector(".decrement");
let resBtn = document.querySelector(".reset");

let count = 0;
console.log(count);
increBtn.addEventListener("click", ()=>{
    count++;
disPlay.textContent = count;
});


decreBtn.addEventListener("click", ()=>{
    count--;
    disPlay.textContent = count;
});

resBtn.addEventListener("click", ()=>{
    count = 0;
    disPlay.textContent = count;
});