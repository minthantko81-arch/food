const recipes = {
  fried: {title:"Fridge-clearing fried rice", ingredients:["1 bowl of cold cooked rice","1 egg","A small handful of chopped vegetables","1 teaspoon of oil","A little soy sauce"], steps:["Heat the oil in a pan.","Add the vegetables and cook until tender.","Add the rice and stir until hot.","Push the rice aside, scramble the egg, then mix everything together.","Season lightly with soy sauce and serve hot."]},
  omelette: {title:"Any-vegetable omelette", ingredients:["2 eggs","A small handful of suitable leftover vegetables","A little oil","Salt and pepper"], steps:["Chop the vegetables into small pieces.","Beat the eggs in a bowl.","Cook the vegetables in a lightly oiled pan.","Pour in the eggs and cook until set.","Fold and serve while hot."]},
  soup: {title:"Clean-out-the-fridge soup", ingredients:["2 cups of suitable chopped vegetables","2–3 cups of stock or water","A little onion or garlic (optional)","Salt and pepper"], steps:["Check that all vegetables are fresh and safe to use.","Add vegetables and stock to a pot.","Simmer until the vegetables are tender.","Season to taste and serve hot."]}
};
const dialog = document.getElementById("recipeDialog");
document.querySelectorAll(".recipe-detail").forEach(button => button.addEventListener("click", () => {
  const recipe = recipes[button.dataset.recipe];
  document.getElementById("dialogTitle").textContent = recipe.title;
  document.getElementById("dialogContent").innerHTML = `<h3>Ingredients</h3><ul>${recipe.ingredients.map(x=>`<li>${x}</li>`).join("")}</ul><h3>Steps</h3><ol>${recipe.steps.map(x=>`<li>${x}</li>`).join("")}</ol>`;
  dialog.showModal();
}));
document.getElementById("closeDialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});

const search = document.getElementById("recipeSearch");
const cards = [...document.querySelectorAll(".recipe-card")];
let activeFilter = "all";
function filterRecipes(){
  const term = search.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach(card=>{
    const tags = card.dataset.tags.split(" ");
    const matches = (activeFilter==="all" || tags.includes(activeFilter)) && card.dataset.search.includes(term);
    card.hidden = !matches;
    if(matches) shown++;
  });
  document.getElementById("emptyRecipes").hidden = shown!==0;
}
search.addEventListener("input",filterRecipes);
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active"); activeFilter=btn.dataset.filter; filterRecipes();
}));

const amount = document.getElementById("wasteAmount");
const cost = document.getElementById("costPerKg");
function updateCalculator(){
  const kg = Math.max(0,Number(amount.value)||0);
  const price = Math.max(0,Number(cost.value)||0);
  const yearlyKg = kg*52;
  const yearlyCost = yearlyKg*price;
  document.getElementById("kgOutput").textContent = `${kg.toFixed(1)} kg`;
  document.getElementById("yearKg").textContent = `${Number.isInteger(yearlyKg)?yearlyKg:yearlyKg.toFixed(1)} kg`;
  document.getElementById("yearCost").textContent = `NT$${Math.round(yearlyCost).toLocaleString("en-US")}`;
  document.getElementById("resultMessage").textContent = kg===0 ? "Great! Your estimate is zero. Keep planning and using food carefully." : `If you cut this estimate in half, you could save about NT$${Math.round(yearlyCost/2).toLocaleString("en-US")} per year.`;
}
amount.addEventListener("input",updateCalculator); cost.addEventListener("input",updateCalculator); updateCalculator();
const menuToggle=document.getElementById("menuToggle"), nav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",open?"true":"false");});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
