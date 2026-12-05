let mainUrl = "https://pokeapi.co/api/v2/pokemon?limit=10&offset=0"
  
const nav = document.getElementById("nav")
const pveBtnElement = document.getElementById("prev")
const nextBtnElement = document.getElementById("next")
const resultElement= document.getElementById("result")
const ilmitElement=document.getElementById("limit")
let state;
pokemonIsRequeust(mainUrl)
function pokemonIsRequeust(url){
    fetch(url).then(
        async (respose)=>{
             let data = await respose.json()
             state  = data;
            console.log(state)
            drawList(data)
            setButtonStatus()
        }
       
    ).catch((error)=>{
        console.log(error);
    })
}
function drawList(){
    resultElement.innerHTML =" "
    let pokemonsElement = document.createElement('ul')
    pokemonsElement.classList.add("pokemonList")
    state.results.forEach((pokemon) => {
        pokemonsElement.innerHTML +=`
        <li onclick="pokemonRequeust('${pokemon.url}')">${pokemon.name}</li>`

    });
    resultElement.appendChild(pokemonsElement)
    showButton()
}   
document.getElementById('limit').addEventListener('change',(event)=>{
    let url = `https://pokeapi.co/api/v2/pokemon?limit=${event.target.value}&offset=0`
    pokemonIsRequeust(url)
})

function pokemonRequeust(url){
fetch(url)
.then(async  (respose) =>{
    let data = await respose.json();
    if(respose.status >300 ){
         resultElement.innerHTML = `
         <button id="btn" onclick="drawList()">Go back</button>
         <div class="pokemon">no such pokemo?</div> 
         `
    }else{
        drawPokemon(data)
    }
})
.catch((error)=>{
    console.log(error);
    resultElement.innerHTML = `
    <button id="btn" onclick="drawList()">Go back</button>
    <div class="pokemon">Try again</div> 
    `
})
function drawPokemon(pokemon){
    hiddenButton()
    resultElement.innerHTML =" "
    let pokemonElement = document.createElement("div")
    pokemonElement.classList.add("pokemon")
    pokemonElement.innerHTML = `
    <button id="btn" onclick="drawList()">Go back</button>
    <p>id : ${pokemon.id}</p>
    <hr>
    <h1>${pokemon.name}</h1>
    <img src="${pokemon.sprites.front_default}">
    `
    let typList = document.createElement('ul')
    populateList(pokemon.types,typList)
    pokemonElement.appendChild(typList)
    resultElement.appendChild(pokemonElement)
    }
   
} 
function populateList(types, ul){
     types.forEach((type)=> {
     let typeIrem = document.createElement('li')
     typeIrem.innerText = type.type.name
     ul.appendChild(typeIrem)
     })
}
function prev(){
pokemonIsRequeust(state.previous)

}

function next(){
    pokemonIsRequeust(state.next)
    
    }
    function setButtonStatus(){
        if(state.previous){
            pveBtnElement.disabled = false;
        }
        else{
            pveBtnElement.disabled = true;
        }
        if(state.previous){
            pveBtnElement.disabled = false;
        }
        else{
            pveBtnElement.disabled = true;
        }
    }
    function hiddenButton(){
    nav.style= "display:none;"
    ilmitElement.style="display:none;"
    }
    function showButton(){
        nav.style= "display:flex;"
        ilmitElement.style="display:block;"
        }