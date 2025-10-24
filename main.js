

const API_KEY = "6GIxFiACOMoxr5UXofpkFVlctRXurJ4GgT5AP7pIQXF4Oz4r6I3iJeWj"

const searchBtn = document.getElementById("searchBtn")
const searchInput = document.getElementById("searchInput")
const containerCard = document.getElementById("containerCard")

//FUNZIONE CHIAMATA API E GESTIONE ERRORI 
const searchImages = async (query) => {
    try {
        const res = await fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=12`, {
            headers: {
                "Authorization": API_KEY
            }
        });
        if (!res.ok) {
            throw new Error(`Èrrore nella richiesta:${res.status}`)
        }
        console.log(res);

        const data = await res.json()

        if (!data.photos|| data.photos.length === 0) {
            containerCard.innerHTML=`
            <p class="text-center text-muted mt-4">Nessuna immagine trovata per ${query}</p>
            `
            return
        }

        createdCardImages(data.photos)

    } catch (error) {
        console.error("Errore nel caricamento delle foto:",error)
        containerCard.innerHTML=`
        <p class="text-center text-danger mt-4">
        Si è verificato un errore nel caricamento delle immagini.${error.message}</p>
        `
    }
}

//FUNZIONE CREAZIONE CARD PER IMMAGINI

function createdCardImages (photos){
    containerCard.innerHTML=""

    photos.forEach(photo => {
        const col = document.createElement("div")
        col.className = "col-12 col-md-6 col-lg-4"

        col.innerHTML = `
        <div class="card shadow-sm h-100 mt-4 m-auto">
            <img src="${photo.src.medium}" class="card-img-top"></img>
            <div class="card-body text-center ">
                <h5 class="card-title">${photo.photographer}</h5>
                <a href="${photo.url}" target="_blank" class=" mt-3 btn btn-sm btn-primary">Vedi su Pexels</a>
            </div>
        </div>
        `;
        containerCard.appendChild(col)
    })
}

//EVENTO BOTTONE DI RICERCA

searchBtn.addEventListener("click",() =>{
    const query= searchInput.value.trim()

    searchImages(query)
})

