function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(aleatorio(1, 5));
console.log(aleatorio(3, 3));
console.log(aleatorio(1, 30));