import React, { Component } from "react";

class ClassAffiche extends Component {
    constructor(props) {
        super(props);
        this.state = {
            login: "",
            mdp: "",
            afficher: ""
        };
    }

    setLogin = (event) => this.setState({ login: event.target.value });
    
    setMdp = (event) => this.setState({ mdp: event.target.value });

    chargeText = () => {
        this.setState({
            afficher: (
                <div>
                    <p>Login : {this.state.login || "rien"}</p>
                    <p>mot de passe : {this.state.mdp || "rien"}</p>
                </div>
            )
        });
    };

    render() {
        return (
            <div>
                <h2>Affiche_object</h2>
                <input placeholder="login" onChange={this.setLogin}/>
                <input placeholder="mdp" onChange={this.setMdp}/>
                <button onClick={this.chargeText}>Valider</button>
                {this.state.afficher}
            </div>
        );
    }
}

export default ClassAffiche;