import { fetchData } from "./modules/cvUser.js";

const users = await fetchData();

console.log(users);

for (let i = 0; i < users.length; i++) {
  let nom = document.createElement("h1");
  let prenom = document.createElement(".prenom");
  let profession = document.createElement(".profession");

  let numero = document.createElement(".numero");
  let email = document.createElement(".email");
  let estActif = document.createElement(".actif");
  let reseaux = document.createElement(".reseaux");

  let formation = document.createElement(".formation");
  let competances = document.createElement(".competances");
  let outils = document.createElement(".outils");
  let hobbies = document.createElement(".hobbies");

  // crée une div   dragand drop,  local storage




  nom.textContent = users[i].nom;
  prenom.textContent = users[i].prenom;
  profession.textContent = users[i].profession;

  numero.textContent = "Numero : " + users[i].contacts.tel;
  email.textContent = "Email : " + users[i].contacts.email;
  reseaux.textContent =
    "Reseaux : " +
    users[i].contacts.reseaux.linkedin +
    " " +
    users[i].contacts.reseaux.github;
  estActif.textContent = " Actif : " + users[i].estActif;

  competances.textContent = "Langage utiliser : " + users[i].competences;
  outils.textContent = " Outils utiliser :" + users[i].outils;
  hobbies.textContent = users[i].hobbies;
}
