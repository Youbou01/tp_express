const express = require("express");
const path = require("path");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const usersRouter = require("./routes/users");
const { authCookie } = require("./middlewares"); 
const users = usersRouter.users;

const app = express();
const PORT = 3000;
const SECRET = "mon_secret_tres_long"; 

// ---------- Middlewares globaux ----------
app.use(helmet());                              
app.use(morgan("dev"));                         
app.use(express.json());                        
app.use(express.urlencoded({ extended: true })); 
app.use(cookieParser());                         

const page = (nom) => path.join(__dirname, nom);

// ---------- Middleware JWT ----------
function authJWT(req, res, next) {
  const header = req.headers["authorization"]; 
  const token = header && header.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token manquant" });
  jwt.verify(token, SECRET, (err, payload) => {
    if (err) return res.status(403).json({ message: "Token invalide" });
    req.user = payload;
    next();
  });
}

// ---------- Pages HTML ----------
app.get("/", (req, res) => res.sendFile(page("index.html")));
app.get("/inscription", (req, res) => res.sendFile(page("inscription.html")));
app.get("/subscribe", (req, res) => res.redirect("/inscription"));
app.get("/contact", (req, res) => res.sendFile(page("contact.html")));

// ---------- 2. Cookies (HTML) ----------
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const id = users.findIndex((u) => u.email === email && u.password === password);
  if (id === -1) return res.status(401).send("Identifiants invalides");

  res.cookie("user", id, { httpOnly: true, maxAge: 3600000 });
  res.redirect("/profil");
});

app.get("/profil", authCookie, (req, res) => {
  res.send("Bienvenue utilisateur " + req.userId);
});

app.get("/logout", (req, res) => {
  res.clearCookie("user");
  res.redirect("/");
});

// ---------- 3. Token JWT (API / JSON) ----------
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const id = users.findIndex((u) => u.email === email && u.password === password);
  if (id === -1) return res.status(401).json({ message: "Identifiants invalides" });

  const token = jwt.sign({ id }, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

app.get("/api/profil", authJWT, (req, res) => {
  res.json({ message: "Accès autorisé", user: req.user });
});

// ---------- Routes users (cookie + validation gérés dans users.js) ----------
app.use("/users", usersRouter);

// ---------- 404 (toujours en dernier) ----------
app.use((req, res) => res.status(404).sendFile(page("404.html")));

app.listen(PORT, () => console.log("Serveur Express sur http://localhost:" + PORT));