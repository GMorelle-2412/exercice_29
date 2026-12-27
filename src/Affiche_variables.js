import React from "react";

const AfficheVariables = () => {
    const login = "tata";
    const mdp = "1234455";

    return (
        <div>
            <h2>Affiche_variables</h2>
            <p>Login : {login}</p>
            <p>Mot de passe : {mdp}</p>
        </div>
    );
};

export default AfficheVariables;