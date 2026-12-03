const http2 = require("http2");

const client = http2.connect("http://localhost:3000");

const req = client.request({
    ":method": "POST",
    ":path": "/inscription",
    "content-type": "application/x-www-form-urlencoded"
});

req.on("response", function(headers) {
    console.log("Status POST :", headers[":status"]);
});

req.write("nom=Sarah&email=sarah@mail.com");
req.end();

req.on("data", function(chunk) {
    console.log(chunk.toString());
});

req.on("end", function() {
    const req2 = client.request({ ":method": "GET", ":path": "/users" });

    req2.on("response", function(headers) {
        console.log("Status GET :", headers[":status"]);
    });

    req2.on("data", function(chunk) {
        console.log(chunk.toString());
    });

    req2.on("end", function() {
        client.close();
    });

    req2.end();
});