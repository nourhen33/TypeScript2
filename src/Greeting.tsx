import React from'react'; 

//creation d'interface pour definir le type des proprietes attendues
interface GreetingProps{
    name: string; // la prop une chaine de caracteres
}
//Composant fonctionnel avec typage des props
const Greeting: React.FC<GreetingProps> =({ name }) => { 
return <div>Bonjour, {name}!</div>;
 };
 export default Greeting;
