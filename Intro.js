console.log("Created by: Brendan Eich. Year: 1995. Company: Netscape (a computer services company). Netscape later worked with ECMA to set the official standards for JavaScript.")


// re-assign

let vegetables = "carrot, broccoli, spinach";
vegetables = "lettuce, cucumber, kale";
console.log(vegetables)                        // Accept re-assignment

const veg = "Carrot"
veg = "Cucumber"
console.log(veg)                  // Can't accept re-assignment

var veggy = "Brinjal"
veggy = "Spinach";
console.log(veggy)                // Accept re-assignment


// re-declare

// let vege = "Potato";
// let vege = "Tomato";           // Can't accept re-declaration

// const Vegg = "Potato";
// const Vegg = "Tomato";         // Can't accept re-declaration

var vegetable = "Tomato";
var vegetable = "Potato";
console.log(vegetable)       // Accept re-declaration

// Scope

{

    let flo = "Daisy"
    const flow = "Rose"
    var flower = "Lily"

}

// console.log(flo)    // Block Scope
// console.log(flow)   // Block Scope
console.log(flower) // Function Scope


// Hositing

console.log(colour)
// let colour = "Green"
// const colour = "Red"
var colour = "Black"    // Supports hoisting
