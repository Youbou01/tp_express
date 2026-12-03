
const http = require("http");
const fs = require("fs");

const serveur = http.createServer(function(req, res) {

    if (req.url === "/" && req.method === "GET") {

        fs.readFile("index.html", function(err, data) {
            if (err) {
                res.writeHead(500);
                res.end("Erreur serveur");
            } else {
                res.writeHead(200, { "Content-Type": "text/html" });
                res.end(data);
            }
        });

    } else if (req.url === "/inscription" && req.method === "GET") {
        fs.readFile("inscription.html", function(err, data) {
            if (err) {
                res.writeHead(500);
                res.end("Erreur serveur");
            } else {
                res.writeHead(200, { "Content-Type": "text/html" });
                res.end(data);
            }
        });

    } else if (req.url === "/subscribe" && req.method === "GET") {
        res.writeHead(302, { "Location": "/inscription" });
        res.end();

    } else if (req.url === "/contact" && req.method === "GET") {

        fs.readFile("contact.html", function(err, data) {
            if (err) {
                res.writeHead(500);
                res.end("Erreur serveur");
            } else {
                res.writeHead(200, { "Content-Type": "text/html" });
                res.end(data);
            }
        });
    } else {
        fs.readFile("404.html", function(err, data) {
            res.writeHead(404, { "Content-Type": "text/html" });
            if (err) {
                res.end("404 - Page introuvable");
            } else {
                res.end(data);
            }
        });
    }
});
serveur.listen(3000, function() {
    console.log("Serveur démarré sur http://localhost:3000");
});
