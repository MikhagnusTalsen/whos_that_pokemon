const landingImg = document.querySelector("#landingImage");
const pokemonImg = document.querySelector("#centralImage");
const pokemonName = document.querySelector("#pokemonName");
const startBtn = document.querySelector("#startBtn");
const goBtn = document.querySelector("#goBtn");
const newBtn = document.querySelector("#newBtn");
const result = document.querySelector("#result");
const answer = document.querySelector("#answer");
goBtn.style.display = "none";
newBtn.style.display = "none";
pokemonName.value = "";

let realName;

startBtn.addEventListener("click", () =>
{
  fetchPokemon();
  
  goBtn.style.display = "inline";
  landingImg.style.display = "none";
  startBtn.style.display = "none";
  pokemonName.style.display = "inline";
  pokemonName.focus();
})

function fetchPokemon()
{
  let randomId = Math.floor(Math.random() * 1010) + 1;
  console.log(randomId);
  let api = `https://pokeapi.co/api/v2/pokemon/${randomId}/`;

  fetch(api)
  .then(reponse => reponse.json())
  .then(data => 
  {
    data = data;
    realName = data.name;
    pokemonImg.src = data.sprites.front_default;
    
    console.log(data);
    
    pokemonName.readOnly = false;
    startBtn.disabled = false;
    goBtn.disabled = false;
    newBtn.disabled = false;
  })
  .catch(error => console.error(error));
}

goBtn.addEventListener("click", () =>
{
  if (pokemonName.value.trim() != "")
  {
    checkGuess();
    goBtn.style.display = "none";
    newBtn.style.display = "inline";
  }
});

function checkGuess()
{
  if (pokemonName.value.toLowerCase().trim() == realName)
  {
    result.style.display = "block";
    result.style.color = "hsl(144, 57.1%, 50.7%)";
    result.textContent = "GOTCHA !!!";

  }
  else
  {
    result.style.display = "block";
    answer.style.display = "block";
    result.style.color = "hsl(360, 57.1%, 50.7%)";
    result.textContent = "OH NO, DO BETTER.";
    answer.textContent = `It was a ${realName}.`;
  }
  // pokemonImg.style.transition = "transform 0.3s";
  pokemonImg.style.transition = "filter 0.3s";
  // pokemonImg.style.transform = "scale (1.4)";
  pokemonImg.style.filter = "brightness(1)";
}
newBtn.addEventListener("click", () =>
{
  // pokemonImg.style.transition = "filter 0s";
  pokemonImg.style.filter = "brightness(0)";
  fetchPokemon();
  pokemonName.value = "";
  result.textContent = "";
  answer.textContent = "";
  goBtn.style.display = "inline";
  newBtn.style.display = "none";
  result.style.display = "none";
  answer.style.display = "none";
  pokemonName.focus();
})

pokemonName.addEventListener("keydown", event => 
{
  if (event.key === "Enter")
  {
    if (goBtn.style.display !== "none")
    {
        goBtn.click();
    }
    else
    {
        newBtn.click();
    }
  }
})

document.addEventListener("keydown", event => 
{
  if (event.key === " " && startBtn.style.display !== "none")
  {
    startBtn.click();
  }
})

