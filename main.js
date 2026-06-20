// let memory = {
//   id: Date.now(),

//   date: new Date().toLocaleDateString(),

//   title: "",

//   thought: "",

//   dream: "",

//   quote: "",

//   bestMoment: "",

//   weirdMoment: "",

//   discoveries: "",

//   mood: "",

//   tags: [],

//   images: []
// };

// console.log(memory);

let saveBtn = document.getElementById("saveBtn");

saveBtn.addEventListener("click", function () {
    
    let title = document.getElementById("title").value;

    let quote = document.getElementById("quote").value;


let memory = {
    id: Date.now(),

    title: title,

    quote: quote
};

console.log(memory);
localStorage.setItem(
   "memory",
   JSON.stringify(memory)
);
});