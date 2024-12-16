let car = {
    brand: 'Ford',
    model: 'Fiesta',
    year: 1997
};

// for (let key in car) {
//     console.log(`using in for object ${key}: ${car[key]}`);
// }

// for (let key of Object.keys(car)) {
//     console.log(`using of for object ${key}: ${car[key]}`);
// }

// for (let value of Object.values(car)) {
//     console.log(`using of for object ${value}`);
// }

// for (let [key, value] of Object.entries(car)) {
//     console.log(`using of for object ${key}: ${value}`);
// }

// arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
arr = [1, 2, 3, 4];
// for (let value of arr) {
//     console.log(`using of for array ${value}`);
// }

// for (let index in arr) {
//     console.log(`using in for array ${index}: ${arr[index]}`);
// }

// for (let index of arr.keys()) {
//     console.log(`using of for array ${index}: ${arr[index]}`);
// }

// for (let [index, value] of arr.entries()) {
//     console.log(`using of for array ${index}: ${value}`);
// }

// console.log(arr.entries());
// console.log(arr.keys());
// console.log(arr.values());

console.log(Object.entries(car));
console.log(Object.keys(car));
console.log(Object.values(car));