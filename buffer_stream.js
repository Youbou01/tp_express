const fs = require("fs");

const mode = process.argv[2];

function Mo(octets) {
    return Math.round(octets / 1024 / 1024) + " Mo";
}

if (mode === "creer") {
    const writer = fs.createWriteStream("gros.txt", { flags: "w" });

    for (let i = 0; i < 5000000; i++) {
        writer.write("Bonjour");
    }
    writer.end();

    writer.on("finish", function() {
        console.log("Fichier gros.txt créé");
    });
    writer.on("error", function(err) {
        console.log(err);
    });

} else if (mode === "buffer") {
    console.log("Mémoire avant lecture : " + Mo(process.memoryUsage().rss));
    const data = fs.readFileSync("./gros.txt", { flag: "r" });

    console.log("Taille du fichier : " + data.length + " octets");
    console.log("Mémoire après lecture : " + Mo(process.memoryUsage().rss));

} else if (mode === "stream") {
    console.log("Mémoire avant lecture : " + Mo(process.memoryUsage().rss));

    let morceaux = 0;
    let octets = 0;
    const reader = fs.createReadStream("gros.txt");

    reader.on("data", function(chunk) {
        morceaux = morceaux + 1;
        octets = octets + chunk.length;
    });

    reader.on("end", function() {
        console.log("Nombre de morceaux : " + morceaux);
        console.log("Nombre total d'octets : " + octets);
        console.log("Mémoire après lecture : " + Mo(process.memoryUsage().rss));
    });

    reader.on("error", function(err) {
        console.log(err);
    });
}