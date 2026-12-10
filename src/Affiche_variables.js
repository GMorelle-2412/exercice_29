import React, { useState } from "react";

const Affiche_variables = ({login, mdp}) => {
    const [login_const, setLogin] = useState(login);
    const [mdp_const, setMdp] = useState(mdp);

    const changeText = () =>{
        
        {document.getElementById("login") ?(
           <p>login ?</p>
        ):(
            <p>rien</p>
        )}
        
        {document.getElementById("mdp") ?(
           <p>MDP ?</p>
        ):(
            <p>rien</p>
        )}
    };

  return(
    <div>
        <input placeholder="login" id = "login"></input>
        <input placeholder="mdp" id = "mdp"></input>
        <button onClick={changeText}>Valider</button>
    </div>
  );
}

export default Affiche_variables;
