import React from "react";

const AfficheObjet = () => {
    const utilisateur = {
        login: "toto",   
        mdp: "1234484"       
    };

    return (
        <div>
            <h2>Affiche_object</h2>
            <p>Login : {utilisateur.login}</p>
            <p>Mot de passe : {utilisateur.mdp}</p>
        </div>
    );
};

export default AfficheObjet;