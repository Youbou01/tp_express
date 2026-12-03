
const BASE = "http://localhost:3000";

async function main() {

    const r1 = await fetch(BASE + "/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            nom: "khalledi",
            prenom: "Sarra",
            email: "sara@example.com"
        })
    });
    console.log("POST ->", r1.status, await r1.json());

    const r2 = await fetch(BASE + "/users");
    console.log("GET ->", r2.status, await r2.json());

    const r3 = await fetch(BASE + "/users/0", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom: "Ali" })
    });
    console.log("PUT ->", r3.status, await r3.json());

    const r4 = await fetch(BASE + "/users/0", {
        method: "DELETE"
    });
    console.log("DELETE ->", r4.status, await r4.json());

}

main().catch(console.error);
