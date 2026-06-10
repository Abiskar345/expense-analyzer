// Starting
const total = document.getElementById("total");
const entertainment = document.getElementById("entertainment");
const needs = document.getElementById("needs");
const count = document.getElementById("count");
const expensive = document.getElementById("highest");

const expenses = [
  { title: "Food", amount: 500, category: "Needs" },
  { title: "Netflix", amount: 300, category: "Entertainment" },
  { title: "Internet", amount: 1000, category: "Needs" },
  { title: "Game", amount: 800, category: "Entertainment" },
  { title: "Electricity", amount: 1200, category: "Needs" },
];

function analyzeExpenses() {
  const totalExpenses = expenses.reduce((acc, cur) => acc + cur.amount, 0);
  total.textContent = totalExpenses;

  const getOnlyEntertainment = expenses
    .filter((filt) => filt.category === "Entertainment")
    // .map((name) => name.title)
    .reduce((acc, cur) => acc + cur.amount, 0);

  entertainment.textContent = getOnlyEntertainment;

  const getOnlyNeeds = expenses
    .filter((filt) => filt.category === "Needs")
    // .map((name) => name.title);
    .reduce((acc, cur) => acc + cur.amount, 0);

  needs.textContent = getOnlyNeeds;

  const getNumOfExp = expenses.length;
  count.textContent = getNumOfExp;

  //   const calcMostExpeExp = expenses.reduce((acc, cur) => {
  //     if (cur.amount > acc.amount) {
  //       return cur;
  //     }
  //     return acc;
  //   }, expenses[0]);
  const calcMostExpeExp = expenses.reduce((acc, cur) =>
    cur.amount > acc.amount ? cur : acc,
  );
  expensive.textContent = ` ${calcMostExpeExp.title} : ${calcMostExpeExp.amount}`;
}

//End
