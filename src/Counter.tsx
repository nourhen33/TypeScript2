import React, { Component } from 'react'; 


// Interface pour l'état
interface CounterState{
    count:number; // etat qui stocke un nombre 
}

class Counter extends Component<{}, CounterState>{ 
    //  Initialisation de l'état avec typage 
state: CounterState= {
 count: 0
 };

//Méthode pour incrémenter le compteur
 increment = ():void => {
 this.setState({ count: this.state.count + 1 }); 
}; 
// Rendu du composant
render() { 
return (
<div> 
<p>Count: {this.state.count}</p> 
<button onClick={this.increment}>Increment</button> 
</div>
 );
 }
 } 
export default Counter;

 