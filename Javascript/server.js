const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");


//json data beolvasasa WOW! micsoda megoldas!
var albumsjson = require('../data/albums.json');
const { json } = require("node:stream/consumers");

const server = http.createServer((request, response) => {
    response.setHeader("Access-Control-Allow-Origin", "*");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type");
    response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

    if (request.method === "OPTIONS") {
        response.writeHead(204);
        response.end();
        return;
    }

    const url = new URL(request.url, "http://localhost:3000");
    const rootDir = path.join(__dirname, "..");

    const staticFiles = {
        "/style.css": { file: "style.css", contentType: "text/css; charset=utf-8" },
        "/Javascript/script.js": { file: "Javascript/script.js", contentType: "text/javascript; charset=utf-8" },
        "/Javascript/cookiemanager.js": { file: "Javascript/cookiemanager.js", contentType: "text/javascript; charset=utf-8" },
        "/Data/albums.json": { file: "Data/albums.json", contentType: "application/json; charset=utf-8" },

        "/Assets/Icons/add.png": { file: "Assets/Icons/add.png", contentType: "image/png; charset=utf-8" },
        "/Assets/Icons/cart.png": { file: "Assets/Icons/cart.png", contentType: "image/png; charset=utf-8" },
        "/Assets/T_heroFINAL.webp": { file: "Assets/T_heroFINAL.webp", contentType: "image/webp; charset=utf-8" },



    };

    const staticFile = staticFiles[url.pathname];

    console.log(`${request.method} ${url.pathname}`);

    if (request.method === "GET" && staticFile) {
        fs.readFile(path.join(rootDir, staticFile.file), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("The server files are unreachable!");
                return;
            }
            response.writeHead(200, { "Content-Type": staticFile.contentType });
            response.end(content);
        });
        return;
    }

    if (request.method === "GET" && url.pathname === "/") {
        fs.readFile(path.join(rootDir, "index.html"), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("Cannot find the index.html file.");
                return;
            }
            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(content);
        });
        return;
    }

    if (request.method === "GET" && url.pathname === "/about") {
        fs.readFile(path.join(rootDir, "about.html"), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("Cannot find the about.html file.");
                return;
            }
            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(content);
        });
        return;
    }

    if (request.method === "GET" && url.pathname === "/shop") {
        fs.readFile(path.join(rootDir, "shop.html"), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("Cannot find the shop.html file.");
                return;
            }
            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(content);
        });
        return;

    }
        if (request.method === "GET" && url.pathname === "/paypal/checkout") {
        fs.readFile(path.join(rootDir, "paypalcherckout.html"), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("Cannot find the paypalcherckout.html file.");
                return;
            }
            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(content);
        });
        return;
    }


    if (request.method === "GET" && url.pathname === "/contact") {
        fs.readFile(path.join(rootDir, "contact.html"), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("Cannot find the contact.html file.");
                return;
            }
            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(content);
        });
        return;
    }
    
    if (request.method === "GET" && url.pathname === "/cart") {
        fs.readFile(path.join(rootDir, "cart.html"), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("Cannot find the cart.html file.");
                return;
            }
            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(content);
        });
        return;
    }



    if (request.method === "GET" && url.pathname.startsWith("/shop/")) {
    const id = url.pathname.split("/")[2];
    //megnezi van e ilyen album
    const albumExists = albumsjson.some(album => album.id == id);

    if (albumExists) {
        fs.readFile(path.join(rootDir, "productpage.html"), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("Cannot find the productpage.html file.");
                return;
            }
            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(content);
        });
        return;
    }
}



    if (request.method === "GET" && url.pathname === "/shop/search") {

        // az urlbol kiszedjuk az adatokat, ami a get()ben van az az =-jel utani erteket adja vissza pl: fasz?q=geci&genre=penisz&sort=utalomaciganyokat mert ugyebar igy epitjuk fel az urlt a script.js-ben
        // url.searchParams.get("q") == geci  ha nincsen utana semmi akkor uresen hagyja
        const q = (url.searchParams.get("q") || "").toLowerCase().trim();
        const genre = (url.searchParams.get("genre") || "all").toLowerCase();
        const sort = url.searchParams.get("sort") || "";



        //egyszeru filtereles: ha a cimeben vagy az artist neveben benne van akkor azt adja vissza
        let results = albumsjson.filter(album => {
            const title = album.title.toLowerCase();
            const artist = album.artist.toLowerCase();
            //bool ertek a matchtext, akkor true ha valamelyik igaz
            const matchText = title.includes(q) || artist.includes(q);

            let matchGenre = false;
            if (genre === "all") {
                matchGenre = true;
            }
            else if (album.genre.toLowerCase() === genre) {
                matchGenre = true;
            }

            // akkor legyen benne az album a resultsvba amikor mindekott matcheles igaz
            return matchText && matchGenre;
        });


        //itt a sortolast nezzuk meg
        if (sort === "price-asc") results.sort((a, b) => a.price - b.price);
        if (sort === "price-desc") results.sort((a, b) => b.price - a.price);

        //itt a localecompare megcsinalja azt a +1 -1 0 dolgokat amit oran csinaltunk
        if (sort === "alphabetically") results.sort((a, b) => a.title.localeCompare(b.title));
        if (sort === "trackcount") results.sort((a, b) => b.trackCount - a.trackCount);
        if (sort === "release") results.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));

        response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify(results));
        return;
    }




    //Nem jo! Ignore!!!!!!
    // if (request.method === "GET" && url.pathname === "/albumsraw") {

    //     response.writeHead(200, { "Content-Type": "applications/json; charset=utf-8" });

    //     console.log(albumsjson)
    //     response.end(JSON.stringify(albumsjson));
    //     return;

    // }






    //404as hiba
    fs.readFile(path.join(rootDir, "404.html"), (error, content) => {
        if (error) {
            response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
            response.end("Cannot find the index.html file.");
            return;
        }
        response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        response.end(content);
    });
    // response.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    // response.end(JSON.stringify({ error: "This site does not exist!" }));
});

server.listen(3000, "127.0.0.1", () => {
    console.log("A szerver fut: http://127.0.0.1:3000");
});