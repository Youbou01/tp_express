const http2 = require("http2");
const fs = require("fs");
const querystring = require("querystring");

const users = [];

function lireFichier(stream, fichier) {
    fs.readFile(fichier, function(err, data) {
        if (err) {
            stream.respond({ ":status": 500 });
            stream.end("Erreur serveur");
        } else {
            stream.respond({ ":status": 200, "content-type": "text/html" });
            stream.end(data);
        }
    });
}

const serveur = http2.createServer();

serveur.on("stream", function(stream, headers) {
    const url = headers[":path"];
    const methode = headers[":method"];

    if (url === "/" && methode === "GET") {
        lireFichier(stream, "index.html");

    } else if (url === "/inscription" && methode === "GET") {
        lireFichier(stream, "inscription.html");

    } else if (url === "/subscribe" && methode === "GET") {
        stream.respond({
            ":status": 302,
            "location": "/inscription"
        });
        stream.end();

    } else if (url === "/inscription" && methode === "POST") {
        let body = "";

        stream.on("data", function(chunk) {
            body += chunk;
        });

        stream.on("end", function() {
            const user = querystring.parse(body);
            users.push(user);
            console.log("Utilisateur ajouté :", user);

            stream.respond({
                ":status": 201,
                "content-type": "application/json"
            });
            stream.end(JSON.stringify({ message: "Inscription réussie", user: user }));
        });

    } else if (url === "/users" && methode === "GET") {
        stream.respond({
            ":status": 200,
            "content-type": "application/json"
        });
        stream.end(JSON.stringify(users));

    } else if (url === "/contact" && methode === "GET") {
        lireFichier(stream, "contact.html");

    } else {
        fs.readFile("404.html", function(err, data) {
            stream.respond({
                ":status": 404,
                "content-type": "text/html"
            });
            if (err) {
                stream.end("404 - Page introuvable");
            } else {
                stream.end(data);
            }
        });
    }
});

serveur.listen(3000, function() {
    console.log("Serveur HTTP/2 démarré sur le port 3000");
});