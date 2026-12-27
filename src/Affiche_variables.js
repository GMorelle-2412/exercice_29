import React, { useState } from "react";

const Affiche_variables = () => {
    const [getLogin, setLogin] = useState("");
    const [getMdp, setMdp] = useState("");
    const [getAffiche, setAfficher] = useState("");

    const fonctionSetLogin = (event) => setLogin(event.target.value);
    
    const fonctionSetMdp = (event) => setMdp(event.target.value);

    const chargeText = () => {
        setAfficher(
            <div>
                <p>Login : {getLogin || "rien"}</p>
                <p>mot de passe : {getMdp || "rien"}</p>
            </div>
        );
    };

    return (
        <div>
            <h2>Affiche_variable</h2>
            <input placeholder="login" onChange={fonctionSetLogin}/>
            <input placeholder="mdp" onChange={fonctionSetMdp}/>
            <button onClick={chargeText}>Valider</button>
            {getAffiche}
        </div>
    );
};

export default Affiche_variables;
