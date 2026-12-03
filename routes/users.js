
const express = require("express");
const { body, validationResult } = require("express-validator");
const { authCookie } = require("../middlewares");

const router = express.Router();

const users = [];

// 1. Validation
const regles = [
    body("nom").notEmpty().withMessage("Nom obligatoire"),
    body("prenom").notEmpty().withMessage("Prénom obligatoire"),
    body("email").isEmail().withMessage("Email invalide"),
    body("password").isLength({ min: 6 }).withMessage("Mot de passe : 6 caractères minimum")
];
// Vérifier les erreurs
function verifier(req, res, next) {
    const errors = validationResult(req);
    if (errors.isEmpty() == false) {
        return res.status(400).json({
            errors: errors.array()
        });
    }
    next();
}

// 2. Inscription
router.post("/", regles, verifier, (req, res) => {
    const user = req.body;
    users.push(user);
    res.status(201).json({
        message: "Inscription réussie",
        user: user
     });
});

// 3. Afficher les utilisateurs
router.get("/", authCookie, (req, res) => {
    res.json(users);
});

// 4. Modifier un utilisateur
router.put("/:id", authCookie, (req, res) => {

    const id = parseInt(req.params.id);

    if (users[id] == undefined) {
        return res.status(404).json({
            message: "Utilisateur introuvable"
        });
    }

    users[id].nom = req.body.nom;
    users[id].prenom = req.body.prenom;
    users[id].email = req.body.email;

    res.json({
        message: "Utilisateur modifié",
        user: users[id]
    });
});

// 5. Supprimer un utilisateur
router.delete("/:id", authCookie, (req, res) => {

    const id = parseInt(req.params.id);

    if (users[id] == undefined) {
        return res.status(404).json({
            message: "Utilisateur introuvable"
        });
    }

    users.splice(id, 1);

    res.json({
        message: "Utilisateur supprimé"
    });
});

// Exporter
router.users = users;

module.exports = router;
