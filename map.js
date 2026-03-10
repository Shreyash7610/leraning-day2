// Create an array of numbers
let numbers = [1, 2, 3, 4];

// Multiply each number by 2
let doubled = numbers.map(function(num) {

  return num * 2;

});

console.log("Original:", numbers);
console.log("Doubled:", doubled); 
//out put
// Original: [1,2,3,4]
// Doubled: [2,4,6,8]