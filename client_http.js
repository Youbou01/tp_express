const http2 = require("http2");

const client = http2.connect("http://localhost:3000");

client.on("error", function(err) {
    console.log("Erreur connexion : " + err.message);
});

function envoyer(chemin, callback) {
    const req = client.request({
        ":path": chemin,
        ":method": "GET"
    });

    let statut = "";
    let corps = "";

    req.on("response", function(headers) {
        statut = headers[":status"];
        if (headers["location"]) {
            console.log("Redirection vers : " + headers["location"]);
        }
    });

    req.on("data", function(morceau) {
        corps = corps + morceau;
    });

    req.on("end", function() {
        console.log("Chemin : " + chemin);
        console.log("Statut : " + statut);
        console.log("Corps : " + corps);
        callback();
    });

    req.end();
}

envoyer("/", function() {
    envoyer("/subscribe", function() {
        envoyer("/abc", function() {
            client.close();
        });
    });
});