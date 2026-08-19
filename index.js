
let name = 'Panashe Likoswe';
console.log('Hello World');
//shld me meaning full 
//cannot start with a number
//cannot use reserved keywords
//can use letters, numbers, underscores, and dollar signs   
//case sensitive
 let firstName = 'Panashe';
 let lastName = 'Likoswe';

 //constants 
 let interestRate = 0.3;
 interestRate = 1;
 interestRate = 2;
 console.log(interestRate);

 let name = 'Panashe'; //string literal
 let age = 30;//number literal
 let isApproved = false; //boolean literal
 let firstName = undefined;
 let lastName = null;

 //Languages Static vs Dynamic

 //reference types are objects, arrays, functions  
 //Objects {}object literal
 let person = {
     name: 'Panashe',
     age: 30
 };

//Dot Notation
person.name = 'Likoswe';
//Bracket Notation
person['name'] = 'Panashe';

console.log(person.name);


//ARRAYS data structure used to present the number of objects  and index determines the positon of the element in the array and an array is an object in java script
//length property returns the number of elements in an array
let selectedColors =[orange, 'blue'];
selectedColors[2] = 'Yellow';
console.log(selectedColors.length);
console.log(selectedColors[0]);
 

//Functions is a set up statement that performs a task or calculates a value
function greet () {
    console.log('Hello World');
}

//i can also call this function by using the function name and parentheses
greet();

//function can have inputs and these inputs can change how the function behaves and these inputs are called parameters
function greet(name , lastName) {
    console.log('Hello ' + name + ' ' + lastName);
}
greet('Panashe', 'Likoswe');
greet('John', 'Doe');

//Function that calculates a value
function square(number) {
    return number * number;
}
let number = square(2);
console.log(number);
