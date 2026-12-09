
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
    const currentPhrase = phrases[phraseIndex]; // jelenleg kivalasztott mondat

    searchBar.placeholder = currentPhrase.substring(0, charIndex); // feldarabolja a mondatot
    if (!isDeleting && charIndex < currentPhrase.length) { // nem torol semmit ES meg nem vegzett
        charIndex++;
        setTimeout(typeWriter, 80); // ujra meghivja magat delayel + egy karakterrel tobbel
    }
    else if (isDeleting && charIndex > 0) { // ugyanaz csak kitorol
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

if (searchBar) {
    typeWriter();

    // Enter lenyomasakor atiranyit a shop oldalra a keresesi kifejezessel
    searchBar.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            const query = encodeURIComponent(searchBar.value.trim());
            if (query) {
                window.location.href = `shop?q=${query}`;
            } else {
                window.location.href = `shop`;
            }
        }
    });
}



// 2. CART DEFINIALASA PUBLIKUSAN

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function AddToCart(productId) {
    const exist = cart.find(a => a.id == productId);
    console.log(exist);

    if (exist) {
        exist.quantity += 1;
    } else {
        const productToCart = { id: productId, quantity: 1 };
        cart = [...cart, productToCart];
    }

    localStorage.setItem("cart", JSON.stringify(cart));
}



// 3. ALBUMOK BETOLTESE (INDEX & CART)

const trendingrecordsElement = document.getElementById("trendingrecords");
const bestsellingrecordsElement = document.getElementById("bestsellingrecords");
const cartElement = document.getElementById("cartElement");

let data = [];

async function loadAlbums() {
    try {
        const response = await fetch("/Data/albums.json");
        data = await response.json();

        // Csak az index oldalon fut le
        if (trendingrecordsElement) {
            trendingRecordsRender();
        }
        if (bestsellingrecordsElement) {
            bestsellingRecordsRender();
        }

        // Csak a cart oldalon fut le
        if (cartElement) {
            renderCart();
        }
    } catch (error) {
        console.error("Failed to load albums:", error);
    }
}
loadAlbums();


// Trending recordok megjelenítése
function trendingRecordsRender() {
    data.forEach(element => {
        if (
            element.title == "Thriller" ||
            element.title == "Flower In A Hurricane [From GTAVI: Original Score] - Single" ||
            element.title == "Homework" ||
            element.title == "Big Fish Theory"
        ) {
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
                            <button class="btn rounded-0 d-flex align-items-center justify-content-center cartbuttom" onClick="AddToCart(${element.id})" type="button">
                                <img src="Assets/Icons/add.png" alt="" width="20" height="20">
                            </button>
                        </div>
                    </div>
                </div>
            `;
            trendingrecordsElement.appendChild(div);
        }
    });
}

// Bestselling recordok betoltese
function bestsellingRecordsRender() {
    data.forEach(element => {
        if (
            element.title == "All Eyez On Me" ||
            element.title == "1989" ||
            element.title == "good kid, m.A.A.d city (Deluxe Version)" ||
            element.title == "Binary - Single"
        ) {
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
                            <button class="btn rounded-0 d-flex align-items-center justify-content-center cartbuttom" onClick="AddToCart(${element.id})" type="button">
                                <img src="Assets/Icons/add.png" alt="" width="20" height="20">
                            </button>
                        </div>
                    </div>
                </div>
            `;
            bestsellingrecordsElement.appendChild(div);
        }
    });
}



// 4. SHOP OLDAL 

const albumsElement = document.getElementById("albums");
const genreMenu = document.getElementById("genreMenu");
const sortMenu = document.getElementById("sortMenu");

if (albumsElement) {
    let selectedGenre = "all";
    let selectedSort = "";

    // URL parameter kiolvasasa (?q=...), ha masik oldalrol kerestek ra
    const urlParams = new URLSearchParams(window.location.search);
    const initialQuery = urlParams.get("q");
    if (initialQuery && searchBar) {
        searchBar.value = initialQuery;
    }

    // Genrek betoltese
    async function loadGenres() {
        try {
            const response = await fetch("/Data/albums.json");
            const albums = await response.json();
            const uniqueGenres = [];

            albums.forEach(album => {
                if (album.genre && !uniqueGenres.includes(album.genre)) {
                    uniqueGenres.push(album.genre);
                }
            });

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

    // Albumok lekerese es megjelenitese
    async function renderAlbums() {
        const q = encodeURIComponent(searchBar ? searchBar.value.trim() : "");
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
                            <button class="btn rounded-0 d-flex align-items-center justify-content-center cartbuttom" onClick="AddToCart(${element.id})" type="button">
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

    // Elo szures mikozben a shop oldalon gepelsz a felso keresobe
    if (searchBar) {
        searchBar.addEventListener("input", () => {
            renderAlbums();
        });
    }

    if (sortMenu) {
        sortMenu.addEventListener("click", (e) => {
            if (!e.target.classList.contains("menu-item")) return;

            selectedSort = e.target.value;

            const label = document.querySelector('[data-bs-placeholder="sort by..."] .combobox-value');
            if (label) {
                label.textContent = e.target.textContent;
            }

            renderAlbums();
        }, true);
    }

    if (genreMenu) {
        genreMenu.addEventListener("click", (e) => {
            if (!e.target.classList.contains("menu-item")) return;

            selectedGenre = e.target.value;

            const label = document.querySelector('[data-bs-placeholder="genre"] .combobox-value');
            if (label) {
                label.textContent = e.target.textContent;
            }

            renderAlbums();
        }, true);
    }

    loadGenres();
    renderAlbums();
}



// 5. CART OLDAL 

function renderCart() {
    if (!cartElement) return;
    cartElement.innerHTML = "";

    if (cart.length == 0) {
        cartElement.innerHTML = `<div class="notfound text-center"><h1>your cart is empty, visit our <a href="shop">shop</a> </h1></div>`;
        return;
    }

    cart.forEach(element => {
        let fullElement = data.find(x => x.id == element.id);
        if (!fullElement) return;

        let div = document.createElement("div");
        div.classList = "col";
        div.innerHTML = `
            <div class="card rounded-0">
                <img src="${fullElement.artworkUrl}" class="card-img-top rounded-0 p-5" alt="${fullElement.title}">
                <div class="card-body">
                    <div class="d-flex align-items-center gap-3">
                        <div>
                            <h4 class="card-title">${fullElement.title.length > 25 ? fullElement.title.slice(0, 25) + '...' : fullElement.title}</h4>
                            <p class="card-text mb-0">${fullElement.artist.length > 35 ? fullElement.artist.slice(0, 35) + '...' : fullElement.artist}</p>
                        </div>
                        <div class="CARTQNRIGHT">
                            <button class="btn btn-primary" onClick="changeQuantity(${element.id}, -1)">-</button>       
                            ${element.quantity}   
                            <button class="btn btn-primary" onClick="changeQuantity(${element.id}, 1)">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        cartElement.appendChild(div);
    });
}

function changeQuantity(id, add) {
    const element = cart.find(a => a.id == id);
    if (!element) return;

    element.quantity += add;
    if (element.quantity <= 0) {
        cart = cart.filter(a => a.id != id);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}