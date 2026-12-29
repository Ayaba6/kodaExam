import { Component } from 'react';

// Une page n'a pas pu se charger, le plus souvent faute de connexion : on le dit, au lieu d'un écran vide.
export default class Secours extends Component {
  state = { panne: false };
  static getDerivedStateFromError() { return { panne: true }; }
  componentDidUpdate(avant) { if (this.state.panne && avant.lieu !== this.props.lieu) this.setState({ panne: false }); }
  render() {
    if (!this.state.panne) return this.props.children;
    return <><h1>Cette page n'a pas pu s'ouvrir</h1><p className="intro">Vérifie ta connexion, puis réessaie. Tes résultats sont gardés.</p><button className="principal" onClick={() => location.reload()}>Réessayer</button></>;
  }
}
