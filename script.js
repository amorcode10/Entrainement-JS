// 1. VARIABLES

const firstName = "Lina";

let age = 25;

const isStudent = true;

const hobbies = ["Football", "Jeux vidéo", "Musique"];

const person = {
    firstName: firstName,
    age: age,
    city: "Colombes"
};


// 2. AFFICHER LES TYPES

console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof hobbies);
console.log(typeof person);


// 3. FONCTION DESCRIPTION

function createDescription(age, city) {
    return `J'ai ${age} ans et j'habite à ${city}.`;
}


// 4. SELECTIONNER LES ELEMENTS HTML

const nameElement = document.querySelector("#name");
const descriptionElement = document.querySelector("#description");
const hobbiesElement = document.querySelector("#hobbies");
const themeButton = document.querySelector("#theme-button");
const card = document.querySelector(".card");
const statusElement = document.querySelector("#status");
const ageButton = document.querySelector("#age-button");


// 5. REMPLIR LA CARTE

nameElement.textContent = firstName;

descriptionElement.textContent = createDescription(age, person.city);


// 6. AFFICHER LES LOISIRS

hobbies.forEach(function (hobby) {

    const item = document.createElement("li");

    item.textContent = hobby;

    hobbiesElement.append(item);

});


// 7. AFFICHER LE STATUT

if (isStudent === true) {
    statusElement.textContent = "Étudiant";
} else {
    statusElement.textContent = "En poste";
}


// 8. CHANGER LE THEME

themeButton.addEventListener("click", function () {

    card.classList.toggle("card--dark");

    if (card.classList.contains("card--dark")) {
        themeButton.textContent = "Thème clair";
    } else {
        themeButton.textContent = "Thème sombre";
    }

});


// 9. AUGMENTER L'AGE

ageButton.addEventListener("click", function () {

    age = age + 1;

    descriptionElement.textContent = createDescription(age, person.city);

});
