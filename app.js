// Question No:1 Round a Number
// Round the number 4.7 using Math.round().

let num = 3.557;
let result = Math.round(num);
console.log(result);


// Question No: 2 Ceil a Decimal
// Use Math.ceil() to round 5.3 up to the next whole number.

let num1 = 5.3;
let result1 = Math.ceil(num1);
console.log(result1);



// Question No:3 Floor a Decimal
// Use Math.floor() to round 8.9 down to the previous whole number.


let num2 = 8.9;
let result2 = Math.floor(num2);
console.log(result2);


// Question No:4 Generate a Random Number (0–1)
// Create a function that returns a random number between 0 and 1 using
// Math.random().

function randonnum(){
    return Math.random();
}
console.log(randonnum());


// Question No:5 Random Integer (0–9)
// Generate a random whole number between 0 and 9.

let randoomnum1 = Math.floor(Math.random()*10);
console.log(randoomnum1);

// Question No:6 Random Integer (1–100)
// Generate a random integer between 1 and 100.
let randomnum2 = Math.floor(Math.random()*100) + 1;
console.log(randomnum2);


// Question No:7 Convert String to Integer
// Use parseInt() to convert the string "42" into a number.
let strnum = "42";
let result3 = parseInt(strnum);
console.log(result3);

// Question No:8 Convert String to Float
// Use parseFloat() to convert "3.14159" into a floating point number.
let strfloat = "3.14159";
let result4 = parseFloat(strfloat);
console.log(result4);



// Question No:9 Round User Input
// Take a number from a form input, round it, and display the result on the page.
function roundnumber(){
    let input = document.querySelector("#fullnum").value;
    let roundvalue = Math.round(Number(input))

    let roundresult = document.querySelector("#output").innerText = "Round number:" + " " + roundvalue;
    console.log(roundresult);
    
}


// Question No:10 Dice Simulator
// Simulate a 6-sided dice roll (returns a number between 1 and 6).

function dicerolling(){
    let dice = Math.floor(Math.random() * 6) + 1;
    console.log("Dice rolling:" + " " + dice);
    return dice;
}
dicerolling()



// Question No:11 Temperature Rounding
// Round a temperature value (e.g., 36.6) to the nearest integer using Math.round().

let temp = 36.6;
let roundtemp = Math.round(temp);
console.log(roundtemp);


// Question No:12 Ceil Shopping Price
// If the product price is $9.25, use Math.ceil() to charge the user $10.
function Extracharges(){
    let price = Number(document.querySelector("#price").value);
    let charged;

    if(price % 1 !== 0){
        charged = Math.ceil(price)
    }else{
        charged = price;
    }
    document.querySelector("#finalprice").innerText = "You need to pay." + " " + charged;
}


// Question No:13 Parse and Add
// Convert two string numbers like "10" and "5.5" using parseInt() and
// parseFloat() and add them.

let num3 = "10";
let num4 = "5.5";
let convertstr1 = parseInt(num3);
let convertstr2 = parseFloat(num4);

let sum = convertstr1 + convertstr2 ;
console.log(sum);


// Question No:14 Random Even Number (2–20)
// Generate a random even number between 2 and 20.

let randomnum = Math.floor(Math.random() * 10) + 1;
let evennum = randomnum * 2;
console.log(evennum);


// Question No:15 Check if Parsed Value is a Number
// Write a function that checks if parseInt(input) is a valid number (not NaN).
function parsnum(input){
    let value = parseInt(input);
    return !isNaN(value);
}
console.log(parsnum("sssss"));
console.log(parsnum("123"));

// Question No:16 Round All Prices in Array
// Given an array of prices with decimals, return a new array with all prices rounded.
let price = [2.6, 7.7, 9.9, 4.5,10.2, 5.6, 3.1, 8.9, 12.5];
let rounall = price.map(price => Math.round(price));
console.log(rounall);


// Question No:17  Simulate Coin Toss
// Use Math.random() to simulate a coin toss that returns "Heads" or "Tails".

let cointoss = Math.random();
if(cointoss > 0.5){
    console.log("head");
}else {
    console.log("tail");
    
}
// Question No:18 Random Integer within Range (Min–Max)
// Create a function that returns a random integer between any two numbers (inclusive).

function randomint(min,max){
     return Math.floor(Math.random() * (max - min +1)) + min;
}
console.log(randomint(3,20));
console.log(randomint(1,10));

// Question No:19 Extract Number from Text
// Use parseFloat() to extract the number from "Total: 45.90 USD".
let text = "Total: 45.90 USD";
let change = parseFloat(text);
console.log(change);
// Nan because parsFloat sirf tb number nikalta ha jb string number sa start ho.
// Now change the method
let text1 = "Total: 45.90 USD";
let chnge1 = parseFloat(text1.match(/\d+(\/\d+)?/));
// match() string k andr num dhondy ga 
// /\d+/ use for digits (0-9)
// (\.\d+)? use for decimal part 
console.log(chnge1);

// Question No:20 Round to Nearest 0.5
// Given a decimal number, round it to the nearest 0.5 (e.g., 4.3 → 4.5, 4.1 → 4.0).
function decimalround(num5){
    return Math.round(num5 * 2) / 2;
}
console.log(decimalround(6.9));
console.log(decimalround(3.1));



