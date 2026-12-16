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

if (searchBar) {
    typeWriter();

    // ha entert nyomunk a kereso savban akkor atiranyit a shop oldalra a beirt szoveggel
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








//cart definialasa publikusan
let cart = []
if (JSON.parse(localStorage.getItem("cart")) == null) {
    cart = []
}
else {
    cart = JSON.parse(localStorage.getItem("cart"))
}
//index.html oldal resze 


const trendingrecordsElement = document.getElementById("trendingrecords")
const bestsellingrecordsElement = document.getElementById("bestsellingrecords")
const cartElement = document.getElementById("cartElement")


// Albumok betoltese a data valtozoba, a /Data/albums.json-bol async funkcio hasznalataval
let data = []
async function loadAlbums() {
    try {
        const response = await fetch("/Data/albums.json");
        data = await response.json();
        if (document.getElementById("titleText")) {
            renderProductPage();
        }
        //Csak akkor fussanak le ezek a scriptek amikor a trendingrecordselement megtalálható az oldalon, tehát csak az index oldalon fut le, ezáltal nem ad hibat masik oldalakon
        if (trendingrecordsElement) {
            trendingRecordsRender();
            bestsellingRecordsRender();

        }
        // ez a cartnal kell (ez nem index.html)
        if (cartElement) {
            renderCart();
            updateCartTotal();
        }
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
                <div class="card rounded-0" onclick="fullAlbumDescriptionRedirect(${element.id})">
                <img src="${element.artworkUrl}" class="card-img-top rounded-0 p-5" alt="${element.artworkUrl}">
                <div class="card-body">
                    <div class="d-flex align-items-center justify-content-between gap-3">
                        <div>
                            <h4 class="card-title">${element.title.length > 25 ? element.title.slice(0, 25) + '...' : element.title}</h4>
                            <p class="card-text mb-0">${element.artist.length > 35 ? element.artist.slice(0, 35) + '...' : element.artist}</p>
                        </div>
                        <button class="btn rounded-0 d-flex align-items-center justify-content-center cartbuttom"  onClick="event.stopPropagation(); AddToCart(${element.id})" type="button">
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
                <div class="card rounded-0" onclick="fullAlbumDescriptionRedirect(${element.id})">
                <img src="${element.artworkUrl}" class="card-img-top rounded-0 p-5" alt="${element.artworkUrl}">
                <div class="card-body">
                    <div class="d-flex align-items-center justify-content-between gap-3">
                        <div>
                            <h4 class="card-title">${element.title.length > 25 ? element.title.slice(0, 25) + '...' : element.title}</h4>
                            <p class="card-text mb-0">${element.artist.length > 35 ? element.artist.slice(0, 35) + '...' : element.artist}</p>
                        </div>
                        <button class="btn rounded-0 d-flex align-items-center justify-content-center cartbuttom" onClick="event.stopPropagation(); AddToCart(${element.id})" type="button">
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

const albumsElement = document.getElementById("albums");
const genreMenu = document.getElementById("genreMenu");
const sortMenu = document.getElementById("sortMenu");
// csak a shop oldalon fut le
if (albumsElement) {
    let selectedGenre = "all";
    let selectedSort = "";

    // kiolvassuk az url-bol a keresest (?q=...) ha masik oldalrol jottunk
    const urlParams = new URLSearchParams(window.location.search);
    const initialQuery = urlParams.get("q");
    if (initialQuery && searchBar) {
        searchBar.value = initialQuery;
    }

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
            //letrehozunk egy gombot amit megformazunkxd, majd valuejat, es a nevet(ami megjelnik a wevboldalon) beallitjuk, majd hozzaadjuk a genre listahoz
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
                <div class="card rounded-0" onclick="fullAlbumDescriptionRedirect(${element.id})">
                    <img src="${element.artworkUrl}" class="card-img-top rounded-0 p-5" alt="${element.title}">
                    <div class="card-body">
                        <div class="d-flex align-items-center justify-content-between gap-3">
                            <div>
                                <h4 class="card-title">${element.title.length > 25 ? element.title.slice(0, 25) + '...' : element.title}</h4>
                                <p class="card-text mb-0">${element.artist.length > 35 ? element.artist.slice(0, 35) + '...' : element.artist}</p>
                            </div>
                            <h4 class="card-text mb-0">${element.price} eur</h4>
                            <button class="btn rounded-0 d-flex align-items-center justify-content-center cartbuttom" onClick="event.stopPropagation(); AddToCart(${element.id})" type="button">
                                <img src="/Assets/Icons/add.png" alt="" width="20" height="20">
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



    if (searchBar) {
        searchBar.addEventListener("input", () => {
            renderAlbums()
        });
    }



    sortMenu.addEventListener("click", (e) => {
        // ignoralja a klikkeket ami nem egy gombon van
        if (!e.target.classList.contains("menu-item")) {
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


//carthoz addolas, onclickel van meghivva a gombon annak az albumnak az idjevel, a termek id-jet adja hozza es a quantity-t amit itt hozunk letre( ha nem volt eddig akkor 1, ha mar volt akkor minen click eggyel noveli)
function AddToCart(productId) {
    const exist = cart.find(a => a.id == productId);

    //product letre volt hozva feleslegesen szoval torolem -dani

    if (exist) {
        exist.quantity += 1;
    }
    else {
        cart.push({ id: productId, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    if (cartElement) {
        renderCart();
        updateCartTotal();
    }
}

//cart
const clearcartElement = document.getElementById("clearcart")
//cart renderelese a szokasos modon
function renderCart() {
    if (!cartElement) return;
    //ha nincs cartelement akkor returnol tehat nem fut lea program tehat nem lesz hiba masik oldalon
    cartElement.innerHTML = ""


    if (cart.length == 0) {
        cartElement.innerHTML = `<div class="notfound text-center"><h1>your cart is empty, visit our <a href="shop">shop</a> </h1></div>`;
    }
    cart.forEach(element => {
        let fullElement = data.find(x => x.id == element.id)
        console.log(element.id)
        console.log(fullElement)
        let div = document.createElement("div")
        div.classList = "col";

        // console.log(element)
        div.innerHTML = `
            <div class="card rounded-0" onclick="fullAlbumDescriptionRedirect(${element.id})">
                <div class="card-body">
                    <div class="d-flex align-items-center gap-3 cart-row">

                        <img src="${fullElement.artworkUrl}"
                            class="cart-cardimg rounded-0"
                            alt="${fullElement.title}">

                        <div class="cart-info">
                            <h4 class="card-title">
                                ${fullElement.title.length > 20 ? fullElement.title.slice(0, 20) + '...' : fullElement.title}
                            </h4>

                            <p class="card-text mb-0">
                                ${fullElement.artist.length > 35 ? fullElement.artist.slice(0, 35) + '...' : fullElement.artist}
                            </p>

                            <br>
                            <h4 class="card-title" style="text-indent: 2rem;">
                                ${(data.find(x => x.id == element.id).price * element.quantity).toFixed(2)} €
                            </h4>
                        </div>

                        <div class="CARTQNRIGHT ms-auto">
                            <button class="btn btn-primary" onclick="event.stopPropagation(); updateCartTotal(); changeQuantity(${element.id},-1)">-</button>
                            ${element.quantity}
                            <button class="btn btn-primary" onclick="event.stopPropagation(); updateCartTotal(); changeQuantity(${element.id},1)">+</button>
                            <button class="btn btn-primary" onclick="event.stopPropagation(); updateCartTotal(); changeQuantity(${element.id},-${element.quantity})">Remove from cart</button>
                        </div>

                    </div>
                </div>
            </div>
            `
        cartElement.appendChild(div)

    });



}
if (clearcartElement) {
    clearcartElement.addEventListener("click", () => {
        cart = []
        localStorage.setItem("cart", JSON.stringify(cart))
        renderCart()
    })
}

//a quantity valtoztatasa a cartban, ha 

function changeQuantity(id, add) {
    const product = data.find(a => a.id == id);

    const element = cart.find(a => a.id == id)
    cart.find(a => a.id == id);


    element.quantity += add;
    if (element.quantity == 0) {
        cart = cart.filter(a => a.id != id);
    }
    localStorage.setItem("cart", JSON.stringify(cart))
    renderCart();
    updateCartTotal();
}


// ha raklikkelunk egy cardra akkor atiranyit annak a cardnak a /shop/id oldalara pl /shop/856131729
function fullAlbumDescriptionRedirect(id) {
    window.location.href = `/shop/${id}`

}


//a release date formattolasa hogy actgually olvashato leghyeny
function formatReleaseDate(convertDate) {
  const date = new Date(convertDate);
// vissza adja a normalis olvashato datumot angol nyelven (en-us) a megadott parameterekkel
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  });
}


function renderProductPage() {
    const pathParts = window.location.pathname.split("/");
    //ez az urlt adja vissza elvalasztva
    const albumId = pathParts[pathParts.length - 1];
    // itt az url utolso resze az id, mert igy iranyitottuk at 
    const album = data.find(item => item.id == albumId);

    if (!album) return;
    //ha nincsnen ilyen album akko nem fut le a funckito




    //megkeressuk az adatoknak a helyeit a htmlben, majd kicsereljuk az albumnak az a adataira
    document.getElementById("productImage").src = album.artworkUrl;
    document.getElementById("artistText").textContent = album.artist.toUpperCase();
    document.getElementById("titleText").textContent = `> ${album.title.toUpperCase().length > 15 ? album.title.toUpperCase().slice(0, 15) + '...' : album.title.toUpperCase()}`;
    document.getElementById("fullTitle").textContent = album.title;
    document.getElementById("textDescription").textContent = album.description || "description unavailable...";
    document.getElementById("textTrackCount").textContent = album.trackCount || "unavailable";
    document.getElementById("textDate").textContent = formatReleaseDate(album.releaseDate) || "unavailable";
    document.getElementById("textGenre").textContent = album.genre || "unavailable";
    document.getElementById("textRecordLabel").textContent = album.recordLabel || "unavailable";
    document.getElementById("textRating").textContent = album.rating || "unavailable";
    document.getElementById("priceText").textContent = `${album.price} EUR`;

    //addgomb megcsinalasa onclickkel
    const addBtn = document.getElementById("productAddToCartBtn");
    if (addBtn) {
        addBtn.onclick = () => AddToCart(album.id);
    }

    const tracklistElement = document.getElementById("tracklist");
    //tracklist megkeresese, feltoltese, ha nincsen akkor unavailable
    const tracks = album.tracklist || [];
    if (tracklistElement) {
        tracklistElement.innerHTML = tracks.length > 0
            ? tracks.map(x => `<li>${x}</li>`).join("")
            : "<li>Tracklist unavailable</li>";
    }
    recommendationRender(album.genre,album.id)

}


function recommendationRender(genre,id) {
    const recommendationElement = document.getElementById("recommendation")
    let limit = 0;
    data.forEach(element => {
        if (limit == 6) {
            return
        }
        let div = document.createElement("div")
        div.classList = "col";
        if (element.genre == genre && element.id != id) {
            // console.log(element)
            div.innerHTML = `
                <div class="card rounded-0" onclick="fullAlbumDescriptionRedirect(${element.id})">
                <img src="${element.artworkUrl}" class="card-img-top rounded-0 p-5" alt="${element.artworkUrl}">
                <div class="card-body">
                    <div class="d-flex align-items-center justify-content-between gap-3">
                        <div>
                            <h4 class="card-title">${element.title.length > 25 ? element.title.slice(0, 25) + '...' : element.title}</h4>
                            <p class="card-text mb-0">${element.artist.length > 35 ? element.artist.slice(0, 35) + '...' : element.artist}</p>
                        </div>
                        <button class="btn rounded-0 d-flex align-items-center justify-content-center cartbuttom"  onClick="event.stopPropagation(); AddToCart(${element.id})" type="button">
                            <img src="/Assets/Icons/add.png" alt="" width="20" height="20">
                        </button>
                    </div>
                </div>
            </div>
                `
            recommendationElement.appendChild(div)
            limit += 1;
        }
    });
}


















// szalitassi dolgok szamolasa

var shippingPrice = 5.99;

function calcTotal() {
    let total = 0;

    cart.forEach(cartItem => {
        const product = data.find(p => p.id == cartItem.id);

        if (product) {
            total += product.price * cartItem.quantity;
        }
    });

    return total;
}

function calcVat(subtotal, shippingPrice) {
    const tax = subtotal * 0.27 / 1.27;
    const total = subtotal + shippingPrice;

    return {
        subtotal: subtotal.toFixed(2),
        shipping: shippingPrice.toFixed(2),
        tax: tax.toFixed(2),
        total: total.toFixed(2)
    };
}

function updateShippingPrice(newValue) {
    shippingPrice = newValue;
}

//szalitasi szoveg beirasa


function AddToCart(productId) {
    const exist = cart.find(a => a.id == productId);

    if (exist) {
        exist.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    if (cartElement) {
        renderCart();
        updateCartTotal();
    }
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
    updateCartTotal();
}

function updateCartTotal() {
    const subtotalElement = document.getElementById("subtotalText");
    if (!subtotalElement) return;

    const subtotal = calcTotal();
    const result = calcVat(subtotal, shippingPrice);

    document.getElementById("subtotalText").textContent =
        `${result.subtotal} €`;

    document.getElementById("shippingText").textContent =
        `${result.shipping} €`;

    document.getElementById("taxText").textContent =
        `${result.tax} €`;

    document.getElementById("totalText").textContent =
        `${result.total} €`;
}

function saveDataForPayPal() {
    const total = Number(calcVat(calcTotal(), shippingPrice).total);

    localStorage.setItem("paypal_total", total.toString());

    let paypalcart = cart.map(element => {
        let fullElement = data.find(x => x.id == element.id);

        if (!fullElement) {
            console.error("Product not found:", element.id);
            return null;
        }

        return {
            ...fullElement,
            quantity: element.quantity
        };
    });
    console.log("PayPal cart:", paypalcart);

    localStorage.setItem("paypalcart", JSON.stringify(paypalcart));

    window.location.href = "/paypal/checkout"
}