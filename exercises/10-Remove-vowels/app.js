// Your code goes here
const rapid = (str) => {
let texto = (str);
for (let index = 0; index < str.length; index++) {
    
   let sinVocales =  str.replaceAll(/[aeiou]/gi, '');
   return sinVocales.toUpperCase();
}
}

// Work above this line; do not change code below
let str = "John";
console.log(rapid(str));
