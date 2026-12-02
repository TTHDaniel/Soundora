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




// const albumsElement = document.getElementById("albums")
// const searchAlbumElement = document.getElementById("searchAlbum")

// if (albumsElement) {
//     let data = []
//     let filteredData = []
//     async function loadAlbums() {
//         try {
//             const response = await fetch("/Data/albums.json");
//             data = await response.json();
//             // console.log(data);
//             renderAlbums()

//         } catch (error) {
//             console.error("Failed to load albums:", error);
//         }
//     }
//     loadAlbums();



//     //albumok betoltese a megszokott modon foreach-csel, a filteredData-ban azt taroljuk amiben benne van a keresomezoben beirt szoveg, default: semmi tehat minden latszik
//     function renderAlbums() {

//         albumsElement.innerHTML = ""
//         filteredData = serachForAlbum()

//         if (filteredData.length > 0) {


//             filteredData.forEach(element => {
//                 let div = document.createElement("div")
//                 div.classList = "col";

//                 // console.log(element)
//                 div.innerHTML = `
            
//                 <div class="card rounded-0">
//                 <img src="${element.artworkUrl}" class="card-img-top rounded-0 p-5" alt="${element.artworkUrl}}">
//                 <div class="card-body">
//                     <div class="d-flex align-items-center justify-content-between gap-3">
//                         <div>
//                             <h4 class="card-title">${element.title.length > 25 ? element.title.slice(0, 25) + '...' : element.title}</h4>
//                             <p class="card-text mb-0">${element.artist.length > 35 ? element.artist.slice(0, 35) + '...' : element.artist}</p>
//                             </div>
//                             <h4 class="card-text mb-0">${element.price} eur</h4>
//                             <button class="btn rounded-0 d-flex align-items-center justify-content-center cartbuttom" type="button">
//                             <img src="Assets/Icons/add.png" alt="" width="20" height="20">
//                         </button>
//                     </div>
//                 </div>
//             </div>
            
//                 `
//                 albumsElement.appendChild(div)

//             });
//         }
//         else {
//             albumsElement.innerHTML = `<div class="notfound text-center"><h1> we don't have the album you are searching for. try another one!</h1></div>`

//         }

//     }


//     searchAlbumElement.addEventListener("input", () => {
//         renderAlbums();


//     })

//     function serachForAlbum() {
        
//         return fetch("/shop/search")
//     }


// }




const albumsElement = document.getElementById("albums");
const searchAlbumElement = document.getElementById("searchAlbum");

if (albumsElement) {
    // Render initial albums by calling renderAlbums() directly
    renderAlbums();

    async function renderAlbums() {
        albumsElement.innerHTML = "";
        
        try {
            // Await the filtered results from the server
            const filteredData = await searchForAlbum();

            if (filteredData.length > 0) {
                filteredData.forEach(element => {
                    let div = document.createElement("div");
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
            } 
            else {
                albumsElement.innerHTML = `<div class="notfound text-center"><h1>we don't have the album you are searching for. try another one!</h1></div>`;
            }
        } 
        catch (error) {
            console.error("Search failed:", error);
        }
    }

    searchAlbumElement.addEventListener("input", () => {
        renderAlbums();
    });

    async function searchForAlbum() {
        const query = searchAlbumElement.value;
        const response = await fetch(`/shop/search?q=${query}`);
        return await response.json();
    }
}
