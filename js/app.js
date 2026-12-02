let numberOfBottles = 10;
const line1 = "green bottles hanging on the wall";
const line2 = "and if one green bottle, should accidentally fall, there will be"

console.log(numberOfBottles);
console.log(line1);
console.log(numberOfBottles);
console.log(line1);
console.log(line2);
console.log(--numberOfBottles);

console.log(numberOfBottles);
console.log(line1);
console.log(numberOfBottles);
console.log(line1);
console.log(line2);
console.log(--numberOfBottles);

let x = 5 + 5;
console.log(x);
//month 1
let bank = 5;
let income = 6;

bank += income;

console.log(bank); //expect 11

//month 2
bank += income;

console.log(bank); //expect 17

//month 3
income +=3;
bank+=income;
console.log(bank); // expect 26

console.log(0%2);
console.log(1%2);
console.log(2%2);
console.log(3%2);
console.log(4%2);


//130 seconds, how many minutes and seconds
let seconds = 130;
let minutes = seconds / 60;
console.log(minutes); // TODO Remove decimals
console.log (130%60);



let gold = 50;
//we pick up 10 gold
gold+= 10;
console.log(gold);
//we get robbed
gold -=20;
console.log(gold);
//we play cards and win 2X
gold *= 2;
console.log(gold);
//tax from goblin
gold /= 2;
console.log(gold);






let numberOfWins = 0;
const totalWins = "Total of wins";
const newTotalWins = "If you manage to win a game your new total will be"

console.log(numberOfWins)
console.log(totalWins);
console.log(newTotalWins);
numberOfWins += 1;
console.log(numberOfWins);

console.log(numberOfWins)
console.log(totalWins);
console.log(newTotalWins);
numberOfWins += 1;
console.log(numberOfWins);



// Implement a program that takes an input for km/h and displays the result in m/s. Input: 72 Output: 20
const kmhText = "Kilometers per hour, is equivalent to"
const msText = "Meters per second"
let kmh = 80;
let ms = kmh / 3.6;
console.log(kmh);
console.log(kmhText);
console.log(ms);
console.log(msText);

// Implement a program that takes a number input for minutes and displays the result in seconds. Input: 3 utput: 180
const minuterText = "minutes is equivalent to";
const sekunderText = "sekunder";
let minuter = 3;
let sekunder = minuter * 60;
console.log(minuter);
console.log(minuterText);
console.log(sekunder);
console.log(sekunderText);

// Implement a program that takes two numbers as input and displays their division result.
// Input: 11, 4
// Output: 2.75
let input1Q4 = 11;
let input2Q4 = 4;
let output2Q4 = input1Q4 / input2Q4;
console.log(output2Q4);


//Implement a program that calculates the remainder of dividing two numbers and displays the result. Input: 11,4. Output: 3
let tal1 = 11;
let tal2 = 4;
let tal3 = tal1 % tal2;
console.log(tal3);

/*EXERCISE: P5-Operators
● From here on out, you will have to Google to find the right functions to use. */

//Implement a program that calculates the area of a circle using a number input for the radius and displays the result. Input: 2 Output: 12,56…
let radius = 2;
let area = Math.PI * (radius ** 2);
console.log(area);

//Implement a program that takes a number input and displays its negation. Input: 11 Output: -11
let num = 11;
let negated = -num;
console.log(negated);

//Implement a program that calculates the BMI of a person using their weight in kilograms and height in meters. Display the BMI value. Input: 70, 1,82 Output: 21,13…
let weight = 70;
let height = 1.82;
let bmi = weight / (height ** 2);
console.log(bmi);

//Implement a program that calculates the length of the hypotenuse of a right triangle using the lengths of the other two sides as inputs. Display the result. Input: 3, 4 Output: 5
let a = 3;
let b = 4;
let hypotenuse = Math.sqrt((a ** 2) + (b ** 2));
console.log(hypotenuse);

//Implement a program that takes a number input representing seconds and converts it to minutes and remaining seconds, then displays the result. Input: 111 Output: 1 minute(s) and 51 second(s
let totalSeconds = 111;
let minits = Math.floor(totalSeconds / 60);
let secinds = totalSeconds % 60;
console.log(minits +  " minute(s) and " + secinds + " second(s) ");

//AND
let pickedUpChild1 = true;
let pickedUpChild2 = true;
let youAreAGoodParent = pickedUpChild1 && pickedUpChild2;
console.log(youAreAGoodParent);



//OR
let isStudent = true;
let isPensioner = false;

let CangetDiscount = isStudent || isPensioner;

console.log(CangetDiscount);


// Mixed Decicions
let isPetrol = true;
let isDiesel = false;
let isElectric = false;

let isAValidCar = isPetrol || isDiesel ||isElectric;
console.log ("Is a Valid Car: " + isAValidCar);

let canUseCarNorway = !isDiesel && isAValidCar;
console.log("I can use this car in Norway: " + canUseCarNorway);

let isGreater = 10 > 11;
console.log(isGreater);

let isEqual = 10 === 9;
console.log(isEqual);

let isNotEqual = 10 !== 9;
console.log(isNotEqual);

let isGreaterOrEqual = 10 >= 9;
console.log(isGreaterOrEqual);

let timePassed = 9;
let timeLimit = 60;
let parkingFine = timePassed >= timeLimit;
console.log(parkingFine);


// Variables
const birthYear = 2007;
const currentYear = 2026;

const maxChildAge = 9;
const maxTeenagerAge = 19;

//logic
const ageOfPerson = currentYear - birthYear;
console.log("person age " + ageOfPerson);

let isUnborn = ageOfPerson <0;
let isChild = ageOfPerson <=maxChildAge && ageOfPerson >=0
let isTeenager = ageOfPerson > maxChildAge && ageOfPerson <= maxTeenagerAge;
let isAdult = ageOfPerson > maxTeenagerAge;


console.log ("Is not born yet: " + isUnborn);
console.log("Is a child: " + isChild);
console.log("Is a teenager: " + isTeenager);
console.log ("Is an adult: " + isAdult)


let correctPassword = true;

if (correctPassword) { //Scope starts
console.log ("Correct!");
console.log ("Welcome!");
} //Scope ends

console.log("End");

let playerTouchGround = false;
let playerHasJetpack = false;
let playerIsJesus = true;

if (playerTouchGround) {
  console.log ("Player is on the ground!")
console.log ("Player can jump")
}

else if (playerHasJetpack) {
  console.log ("Player is in the air!")
  console.log ("Player flies away!")
}

else if (playerIsJesus) {
  console.log ("Player can fly!")
}

else {
  console.log ("Player is in the air!")
  console.log ("Player CANNOT jump!")
  console.log ("Player has no backpack!")

}
let isLoggedIn = false;
let text;

// text = isLogged in ? "Logged in" : "Logged out";

if  (isLoggedIn) {
  text = ("Logged in");
}

else {
  text = ("Logged out");
}

console.log(text);

