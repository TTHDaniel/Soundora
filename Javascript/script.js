// searchbar animacio loop
const searchBar = document.querySelector('input[type="search"]');
const phrases = [
    "search for anything",
    "search for your favourite songs",
    "search for something new",
    "search for inspiration",
    "search for whatever you like",
    "search for your next adventure"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentPhrase = phrases[phraseIndex]; //jelenleg kivalasztott mondat

    searchBar.placeholder = currentPhrase.substring(0, charIndex); // feldarabolja a mondatto
    if (!isDeleting && charIndex < currentPhrase.length) { // nem torol semmit ES meg nem vegzett
        charIndex++;
        setTimeout(typeWriter, 80); // ujra meghivja magat delayel + egy karakterrel tobbel
    }
    else if (isDeleting && charIndex > 0) { // ugyanaz csak kitotr
        charIndex--;
        setTimeout(typeWriter, 40);
    }
    else {
        isDeleting = !isDeleting;

        if (!isDeleting) {
            phraseIndex = (phraseIndex + 1) % phrases.length; // ha az animacio a vegere er akkor a legelejerol kezdje a kovetkezot
        }

        setTimeout(typeWriter, 800); // delay aztan mehet ujra az egesz folyamat
    }
}
typeWriter();


//index.html oldal resze 


const trendingrecordsElement = document.getElementById("trendingrecords")
const bestsellingrecordsElement = document.getElementById("bestsellingrecords")


//Csak akkor fussanak le ezek a scriptek amikor a trendingrecordselement megtalálható az oldalon, tehát csak az index oldalon fut le, ezáltal nem ad hibat masik oldalakon
if (trendingrecordsElement) {
    // Albumok betoltese a data valtozoba, a /Data/albums.json-bol async funkcio hasznalataval
    let data = []
    async function loadAlbums() {
        try {
            const response = await fetch("/Data/albums.json");
            data = await response.json();
            // console.log(data);
            trendingRecordsRender();
            bestsellingRecordsRender();

        } catch (error) {
            console.error("Failed to load albums:", error);
        }
    }
    loadAlbums();



    //Trending recordok megjelenítése szokásos módszerrel. 

    //Ha a title vagy artist nev hosszabb mint a megadott karakter(25,35) akkor ...-ot rak a végére
    function trendingRecordsRender() {
        data.forEach(element => {
            let div = document.createElement("div")
            div.classList = "col";
            if (element.title == "Thriller" || element.title == "Flower In A Hurricane [From GTAVI: Original Score] - Single" || element.title == "Homework" || element.title == "Big Fish Theory") {
                // console.log(element)
                div.innerHTML = `
                <div class="card rounded-0">
                <img src="${element.artworkUrl}" class="card-img-top rounded-0 p-5" alt="${element.artworkUrl}}">
                <div class="card-body">
                    <div class="d-flex align-items-center justify-content-between gap-3">
                        <div>
                            <h4 class="card-title">${element.title.length > 25 ? element.title.slice(0, 25) + '...' : element.title}</h4>
                            <p class="card-text mb-0">${element.artist.length > 35 ? element.artist.slice(0, 35) + '...' : element.artist}</p>
                        </div>
                        <button class="btn rounded-0 d-flex align-items-center justify-content-center cartbuttom" type="button">
                            <img src="Assets/Icons/add.png" alt="" width="20" height="20">
                        </button>
                    </div>
                </div>
            </div>
                `
                trendingrecordsElement.appendChild(div)
            }
        });
    }

    //bestselling recordok betoltese az elozo modszerrel
    function bestsellingRecordsRender() {
        data.forEach(element => {
            let div = document.createElement("div")
            div.classList = "col";
            if (element.title == "All Eyez On Me" || element.title == "1989" || element.title == "good kid, m.A.A.d city (Deluxe Version)" || element.title == "Binary - Single") {
                // console.log(element)
                div.innerHTML = `
                <div class="card rounded-0">
                <img src="${element.artworkUrl}" class="card-img-top rounded-0 p-5" alt="${element.artworkUrl}}">
                <div class="card-body">
                    <div class="d-flex align-items-center justify-content-between gap-3">
                        <div>
                            <h4 class="card-title">${element.title.length > 25 ? element.title.slice(0, 25) + '...' : element.title}</h4>
                            <p class="card-text mb-0">${element.artist.length > 35 ? element.artist.slice(0, 35) + '...' : element.artist}</p>
                        </div>
                        <button class="btn rounded-0 d-flex align-items-center justify-content-center cartbuttom" type="button">
                            <img src="Assets/Icons/add.png" alt="" width="20" height="20">
                        </button>
                    </div>
                </div>
            </div>
                `
                bestsellingrecordsElement.appendChild(div)
            }
        });
    }
}






//shop.html oldal kod



// const albumsElement = document.getElementById("albums");
// const searchAlbumElement = document.getElementById("searchAlbum");

// if (albumsElement) {
//     renderAlbums();

//     async function renderAlbums() {
//         albumsElement.innerHTML = "";

//         try {
//             const filteredData = await searchForAlbum();

//             if (filteredData.length > 0) {
//                 filteredData.forEach(element => {
//                     let div = document.createElement("div");
//                     div.classList = "col";

//                     div.innerHTML = `
//                     <div class="card rounded-0">
//                         <img src="${element.artworkUrl}" class="card-img-top rounded-0 p-5" alt="${element.title}">
//                         <div class="card-body">
//                             <div class="d-flex align-items-center justify-content-between gap-3">
//                                 <div>
//                                     <h4 class="card-title">${element.title.length > 25 ? element.title.slice(0, 25) + '...' : element.title}</h4>
//                                     <p class="card-text mb-0">${element.artist.length > 35 ? element.artist.slice(0, 35) + '...' : element.artist}</p>
//                                 </div>
//                                 <h4 class="card-text mb-0">${element.price} eur</h4>
//                                 <button class="btn rounded-0 d-flex align-items-center justify-content-center cartbuttom" type="button">
//                                     <img src="Assets/Icons/add.png" alt="" width="20" height="20">
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                     `;
//                     albumsElement.appendChild(div);
//                 });
//             } 
//             else {
//                 albumsElement.innerHTML = `<div class="notfound text-center"><h1>we don't have the album you are searching for. try another one!</h1></div>`;
//             }
//         } 
//         catch (error) {
//             console.error("Search failed:", error);
//         }
//     }

//     searchAlbumElement.addEventListener("input", () => {
//         renderAlbums();
//     });

//     async function searchForAlbum() {
//         const query = searchAlbumElement.value;
//         const response = await fetch(`/shop/search?q=${query}`);
//         return await response.json();
//     }
// }






const albumsElement = document.getElementById("albums");
const searchAlbumElement = document.getElementById("searchAlbum");
const genreMenu = document.getElementById("genreMenu");
const sortMenu = document.getElementById("sortMenu");

if (albumsElement) {
    let selectedGenre = "all";
    let selectedSort = "";

    // genrek betoltese 
    async function loadGenres() {
        try {
            const response = await fetch("/Data/albums.json");
            const albums = await response.json();
            const uniqueGenres = [];

            //az uniqueGenresbe berakjuk azt ami nincs mar benne (IGY MINDENBOL CSAK EGHY VAN)
            albums.forEach(album => {

                if (album.genre && !uniqueGenres.includes(album.genre)) {
                    uniqueGenres.push(album.genre);
                }
            });
            //letrehozunk egy gombot ami megformazunkxd, majd valuejat, es a nevet(ami megjelnik a wevboldalon) beallitjuk, majd hozzaadjuk a genre listahoz
            uniqueGenres.forEach(genre => {
                const btn = document.createElement("button");
                btn.className = "menu-item";
                btn.type = "button";
                btn.value = genre.toLowerCase();
                btn.dataset.bsValue = genre.toLowerCase();
                btn.textContent = genre;
                genreMenu.appendChild(btn);
            });
        } catch (error) {
            console.error("Failed to load genres:", error);
        }
    }

    // szerverbol lehuzzuk az adatokat

    //felepitjuk az url elemeit (q = kereses, genre = genre, sort = sort wowxd)
    //utana szokasos modon rendereljuk csak most asynccel es try catchel
    async function renderAlbums() {
        const q = encodeURIComponent(searchAlbumElement ? searchAlbumElement.value : "");
        const genre = encodeURIComponent(selectedGenre);
        const sort = encodeURIComponent(selectedSort);

        try {
            const response = await fetch(`/shop/search?q=${q}&genre=${genre}&sort=${sort}`);
            const filteredData = await response.json();

            albumsElement.innerHTML = "";

            if (filteredData.length === 0) {
                albumsElement.innerHTML = `<div class="notfound text-center"><h1>we don't have the album you are searching for. try another one!</h1></div>`;
                return;
            }

            filteredData.forEach(element => {
                const div = document.createElement("div");
                div.classList = "col";
                div.innerHTML = `
                <div class="card rounded-0">
                    <img src="${element.artworkUrl}" class="card-img-top rounded-0 p-5" alt="${element.title}">
                    <div class="card-body">
                        <div class="d-flex align-items-center justify-content-between gap-3">
                            <div>
                                <h4 class="card-title">${element.title.length > 25 ? element.title.slice(0, 25) + '...' : element.title}</h4>
                                <p class="card-text mb-0">${element.artist.length > 35 ? element.artist.slice(0, 35) + '...' : element.artist}</p>
                            </div>
                            <h4 class="card-text mb-0">${element.price} eur</h4>
                            <button class="btn rounded-0 d-flex align-items-center justify-content-center cartbuttom" type="button">
                                <img src="Assets/Icons/add.png" alt="" width="20" height="20">
                            </button>
                        </div>
                    </div>
                </div>
                `;
                albumsElement.appendChild(div);
            });
        } catch (error) {
            console.error("Search failed:", error);
        }
    }



    searchAlbumElement.addEventListener("input", ()=> {
        renderAlbums()
    
    });


   
    sortMenu.addEventListener("click", (e) => {
        // ignoralja a klikkeket ami nem egy gombon van
        if (!e.target.classList.contains("menu-item")){
            return
        }

       // elmentjuk a kivalasztott sortot
        selectedSort = e.target.value;

        // a lathato kijelolt elem frissitese
        const label = document.querySelector('[data-bs-placeholder="sort by..."] .combobox-value');
        if (label) {
            label.textContent = e.target.textContent;
        }

        renderAlbums();
    }, true);

//a true kell a vegen valami bootstrap bullshit miatt

//  genre menu ugyanugy megcsinalva
    
    genreMenu.addEventListener("click", (e) => {
        
        if (!e.target.classList.contains("menu-item")) return;
        selectedGenre = e.target.value;


        const label = document.querySelector('[data-bs-placeholder="genre"] .combobox-value');
        if (label) {
            label.textContent = e.target.textContent;
        }
        renderAlbums();
    }, true);
 


    loadGenres();
    renderAlbums();
}

// DATUM FORMAZAS :)))
function formatDate(dateString) {
    const date = new Date(dateString);

    return new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(date);
}