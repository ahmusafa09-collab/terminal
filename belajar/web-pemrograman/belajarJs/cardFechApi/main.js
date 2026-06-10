const { createElement } = require("react");

const perentCard = document.getElementById("perent-card");

async function getData(){
    try{
        const fetchApi = await fetch(`link json`)
        const data = fetchApi.js()

        data.slice(0,5).map((items) => {
            const card = createElement(`div`);
            card.className = "w-[370px] h-[150px] bordder-gray-400 rounded-md p-5 space-y-2"

            card.innerHTML = `
            <h1>${items.title}</h1>
            <p class="text-[10px] text-gray-600">${items.body}</p>
            `

            perentCard.appendChild(card)
        })

    }catch(error){
        alert(`error : ${error.message}`)
    }

    
}
getData()