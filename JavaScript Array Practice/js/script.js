const fruits = ["Apple", "Strawberry", "Orange", "Pear", "Pear"];

document.getElementById("fruit1").textContent = fruits[0];
document.getElementById("fruit2").textContent = fruits[1];
document.getElementById("fruit3").textContent = fruits[2];
document.getElementById("fruit4").textContent = fruits[3];
document.getElementById("fruit5").textContent = fruits[4];

document.getElementById("totalFruits").textContent =
    `Total fruits: ${fruits.length}`;

document.getElementById("firstFruit").textContent =
    `First fruit: ${fruits[0]}`;

document.getElementById("lastFruit").textContent =
    `Last fruit: ${fruits[fruits.length - 1]}`;		