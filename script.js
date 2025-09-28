
const results = [
  {
    category: "Reaction",
    score: 80,
    icon: "./icon-reaction.svg",
    class: 'reaction'
  },

  {
    category: "Memory",
    score: 92,
    icon: "./icon-memory.svg",
    class: 'memory'
  },
  {
    category: "Verbal",
    score: 61,
    icon: "./icon-verbal.svg",
    class: 'verbal'
  },
  {
    category: "Visual",
    score: 72,
    icon: "./icon-visual.svg",
    class: 'visual'
  }
];



let resultHtml = '';

results.forEach((result) => {

  resultHtml += `
  
     <div class="summary ${result.class}">

            <div class="name-area">
              <img src="${result.icon}" alt="${result.category}">

              <p class="name"> ${result.category} </p>
            </div>
           
            <p>${result.score} <span>/ 100</span></p>

          </div>
  

  `
});


document.querySelector('.js-result-summary').
innerHTML = resultHtml;