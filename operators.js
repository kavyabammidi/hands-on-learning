// Arithmteic opeators

let x=10;
let y =3;

console.log(x+y); //addition
console.log(x-y); //substraction
console.log(x * y); //multiplication
console.log(x / y); //division
console.log(x % y); //remainder
console.log(x ** y); //exponentiation

let z=12;
console.log(z++) //increment 

console.log(z--) //decrement 

//Assignment operators

console.log(x+=10)  //x=x+10----->20
console.log(y*=2);  //y=y*3--->6

//Comparison operators output is always boolean 

console.log(x>10); //false
console.log(x>=10); //true
console.log(x<10); //false
console.log(x<=10); //true

//Equality 
console.log(x==10)
console.log(x!=10)
console.log(x=='10');



// === checks both type and value ,== only checks value 
console.log('1'===1);//false
console.log(1===1);//true
console.log(1==1)//true
console.log('2'==2)//true
console.log(2==3);//false
console.log('2'==='3')//false

console.log(true==true) //true
console.log('true'===true) //false



//Terneray opearator

let marks=100
let grade=marks>=100 ? 'excellent' : 'ok'
console.log(grade)

// logical opearators

//and true if both stmts are true
console.log(true && true);
console.log(true && false);
console.log( 0 && 1)

// or true if one of the stmts true
console.log( 0 || 1);
console.log(1 ||1)

//falsy values [undefined,null,0,false,'',NaN] other than this all are truthy
//short circuiting 
console.log(false || undefined|| 1 || 2 || 0)//1

// bitwise operators & ,| 
console.log(2|3) //3
console.log(2 & 3) //2

//EXCERSICE SWAP VARIABLES 

let a='red';
let b='blue';
let c=a;
a=b;
b=c;
console.log(a)
console.log(b)
// [a,b]=[b,a]; //USING DESTRUCTURING
