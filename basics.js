console.log("hello world");

// variables
//JAVASCRIPT  is dynamically typed language we dont need to declare the type of the variable infront 
//VARIABLES EXAMPLES:
//primitive datatypes
place='visakhapatnam'; // String literal
age=21;                // Number literal
isMarried=false;        //Boolean
LastName=undefined;     //undefined
MiddleName=null;        //object

// Reference datatypes:

//OBJECT CREATION
let student={
    name:'kavya',
    id:30
};


console.log(student);
console.log(student.name); //dot notation
student['name']='devi';     // bracket notation
student.name='kavya;'
console.log(student.name)

//arrays
let arr=['kavya','devi',1];
console.log(arr);


//typeof operation to know the datatype of the variable
console.log(typeof student); //object 
console.log(typeof arr);   //object 

//actually in javascript array is also an type of object which has some extra methods ,
// array is for ordered sequential data in which we access elements through indexes 0,1,2
//object is for unordered data in which we store and acess the dtaa through key value pairs


//FUNCTIONS
//set of statements which perform the task or calculate something 

function cube(number){
    return number*number*number

}

console.log(cube(3))