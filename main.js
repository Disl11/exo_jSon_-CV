import { fetchData } from "./modules/cvUser.js";

const users = await fetchData();

console.log(users);

for (let i = 0; i < users.length; i++) {
  const user = users[i];

  const cvContainer = document.createElement("div");
  cvContainer.className = "cv-container";

  // ========== COLONNE GAUCHE ==========
  const leftCol = document.createElement("div");
  leftCol.className = "cv-left";

  const img = document.createElement("img");
  img.className = "cv-photo";
  img.src = "./image/Default-Profile.png";
  leftCol.appendChild(img);

  const infoList = document.createElement("ul");
  infoList.className = "cv-info-list";

  // ---- Email ----
  const email = document.createElement("li");
  const emailLabel = document.createElement("strong");
  emailLabel.textContent = "Email : ";
  const emailText = document.createElement("span");
  emailText.textContent = user.contacts.email;
  email.appendChild(emailLabel);
  email.appendChild(emailText);

  // ---- Téléphone ----
  const tel = document.createElement("li");
  const telLabel = document.createElement("strong");
  telLabel.textContent = "Téléphone : ";
  const telText = document.createElement("span");
  telText.textContent = user.contacts.tel;
  tel.appendChild(telLabel);
  tel.appendChild(telText);

  // ---- Actif ----
  const actif = document.createElement("li");
  const actifLabel = document.createElement("strong");
  actifLabel.textContent = "Actif : ";
  const actifText = document.createElement("span");

  if (user.estActif) {
  actifText.textContent = "Oui";
  } else {
  actifText.textContent = "Non";
  }

  actif.appendChild(actifLabel);
  actif.appendChild(actifText);

  // --- Réseaux ---
  const reseaux = document.createElement("li");

  const reseauxLabel1 = document.createElement("strong");
  reseauxLabel1.textContent = "LinkedIn : ";
  const linkedinText = document.createElement("span");
  linkedinText.textContent = user.contacts.reseaux.linkedin;
  reseaux.appendChild(reseauxLabel1);
  reseaux.appendChild(linkedinText);

  reseaux.appendChild(document.createElement("br"));

  const reseauxLabel2 = document.createElement("strong");
  reseauxLabel2.textContent = "GitHub : ";
  const githubText = document.createElement("span");
  githubText.textContent = user.contacts.reseaux.github;
  reseaux.appendChild(reseauxLabel2);
  reseaux.appendChild(githubText);

  infoList.appendChild(email);
  infoList.appendChild(tel);
  infoList.appendChild(actif);
  infoList.appendChild(reseaux);
  leftCol.appendChild(infoList);

  // ---- Compétences ----
  const competences = document.createElement("div");
  competences.className = "cv-section";
  const titreComp = document.createElement("h3");
  titreComp.textContent = "Compétences";
  const contenuComp = document.createElement("p");
  contenuComp.textContent = user.competences;
  competences.appendChild(titreComp);
  competences.appendChild(contenuComp);
  leftCol.appendChild(competences);

  // ---- Outils ----
  const outils = document.createElement("div");
  outils.className = "cv-section";
  const titreOutils = document.createElement("h3");
  titreOutils.textContent = "Outils";
  const contenuOutils = document.createElement("p");
  contenuOutils.textContent = user.outils;
  outils.appendChild(titreOutils);
  outils.appendChild(contenuOutils);
  leftCol.appendChild(outils);

  // ---- Hobbies ---- 
  const hobbies = document.createElement("div");
  hobbies.className = "cv-section";
  const titreHobbies = document.createElement("h3");
  titreHobbies.textContent = "Hobbies";
  const contenuHobbies = document.createElement("p");
  contenuHobbies.textContent = user.hobbies;
  hobbies.appendChild(titreHobbies);
  hobbies.appendChild(contenuHobbies);
  leftCol.appendChild(hobbies);

  // ========== COLONNE DROITE ==========
  const rightCol = document.createElement("div");
  rightCol.className = "cv-right";

  const nameBlock = document.createElement("div");
  nameBlock.className = "cv-name-block";

  const prenomNom = document.createElement("h1");
  prenomNom.textContent = user.prenom + " " + user.nom;

  const profession = document.createElement("h2");
  profession.textContent = user.profession;

  nameBlock.appendChild(prenomNom);
  nameBlock.appendChild(profession);
  rightCol.appendChild(nameBlock);

  
  const description = document.createElement("p");
  description.className = "cv-description";
  description.textContent = "Le lorem ipsum est, en imprimerie, une suite de mots sans signification utilisée à titre provisoire pour calibrer une mise en page, le texte définitif venant remplacer le faux-texte dès qu'il est prêt ou que la mise en page est achevée. Généralement, on utilise un texte en faux latin, le Lorem ipsum ou Lipsum.";

  // ---- diplômes ----

  const diplomesTitre = document.createElement("h3");
  diplomesTitre.className = "diplome-titre"
  diplomesTitre.textContent = "Diplomes : "

  const diplomesListe = document.createElement("ul");
  diplomesListe.className = "diplome-list"
  
  for (let y = 0; y < user.diplomes.length; y++){
    const diplome = user.diplomes[y]

    const li = document.createElement("li");


    const intitule = document.createElement("strong");
  intitule.textContent = diplome.intitule;

  const details = document.createElement("p");
  details.textContent = diplome.etablissement.nom + " , " + diplome.etablissement.ville + " - "  + diplome.annee_obtention;

  li.appendChild(intitule);
  li.appendChild(document.createElement("br"));
  li.appendChild(details);

  diplomesListe.appendChild(li);
    
  }


  rightCol.appendChild(description);
  rightCol.appendChild(diplomesTitre);
  rightCol.appendChild(diplomesListe);


  // ---- Assemblage final ----
  cvContainer.appendChild(leftCol);
  cvContainer.appendChild(rightCol);
  document.body.appendChild(cvContainer);
}