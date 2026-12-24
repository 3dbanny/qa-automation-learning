
let user = {     // an object
  name: "John",  // by key "name" store value "John"
  age: 30,       // by key "age" store value 30
  ["like birds"]: true
};
console.log(user.name); // John
console.log(user.age);  // 30
console.log(user["like birds"]); // true

/*---*/

let fruit = "apple";
let bag = {
    [fruit]: 10 // the name of the property is taken from the variable fruit
};
console.log(bag.apple); // 10

/*---*/

function makeUser(name, age) {
  return {
    name: name,
    age: age,
  };
}

let firstUser = makeUser("John", 30);
console.log(firstUser.name); // John

/*---*/

let secondUser = {
  name: "John",
  age: 30,
  isAdmin: true
};

for (let key in secondUser) {
  // keys
  console.log( key + ": " + secondUser[key] );  // name: John, age: 30, isAdmin: true

}


let user1 = {};
let name = "John";
let surname = "Smith";
user1.name = "Pete"; // change the property value
delete user1.name; // remove the property "John" from the object

function isEmpty(obj) {
  for (let key in obj) {
    // if the loop has started, there is a property
    return false;
  }
  return true;
}   

console.log(isEmpty(user1)); // true
console.log(isEmpty(firstUser)); // false

let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
}

function sumSalaries(salaries) {
  let sum = 0;
    for (let key in salaries) {
      sum += salaries[key];
    }
  return sum;
}

console.log(sumSalaries(salaries)); // 390


/*Object references and copying*/
let user3 = { name: 'John' };
let admin3 = user3; // copy the reference
admin3.name = 'Pete';
console.log(user3.name); // 'Pete', changes are seen from the "user3" reference

/*Comparison by reference*/
//case 1
let a1 = {};
let b1 = a1; // copy the reference

console.log( a1 == b1 ); // true, both variables reference the same object
console.log( a1 === b1 ); // true

// case 2
let a2 = {};
let b2 = {}; // two independent objects

console.log( a2 == b2 ); // false

/*Cloning and merging, Object.assign*/
let user4 = {
  name: "John",
  age: 30
};

let clone = {}; // the new empty object

// let's copy all user properties into it
for (let key in user4) {
  clone[key] = user4[key];
}

// now clone is a fully independent object with the same content
clone.name = "Pete"; // changed the data in it

console.log( user4.name ); // still John in the original object
console.log( clone.name ); // Pete, the data in the clone was changed

//Assigning to an object
let user5 = { name: "John" };

let permissions1 = { canView: true };
let permissions2 = { canEdit: true };

// copies all properties from permissions1 and permissions2 into user
Object.assign(user, permissions1, permissions2);

// now user = { name: "John", canView: true, canEdit: true }
console.log(user.name); // John
console.log(user.canView); // true
console.log(user.canEdit); // true

/*Nested cloning*/
let user6 = {
  name: "John",
  sizes: {
    height: 182,
    width: 50
  }
};
console.log( user6.sizes.height ); // 182

/*structuredClone*/
let user7 = {
  name: "John",
  sizes: {
    height: 182,
    width: 50
  }
};
let clone7 = structuredClone(user7);
console.log( user7.sizes === clone7.sizes ); // false, different objects
// user and clone are totally unrelated now
user7.sizes.width = 60;    // change a property from one place
console.log(clone7.sizes.width); // 50, not related

/*Object methods, "this"*/
let user8 = {
  sayHi: () => {
    console.log ("Hello");
  }
};
user8.sayHi(); // Hello

/*The "this" keyword*/
let user9 = {
  name: "John",
  age: 30,
  sayHi: function() {
    console.log("Hello, " + this.name);
  }
};
user9.sayHi(); // Hello, John

//Arrow functions are special: they don’t have their “own” this. 
//If we reference this from such a function, it’s taken from the outer “normal” function.

let user10 = {
  firstName: "Ilya",
  sayHi() {
    let arrow = () => console.log(this.firstName);
    arrow();
  }
};
user10.sayHi(); // Ilya

/*Optional chaining '?.'*/

//Here’s the safe way to access user.address.street using ?.:
let user11 = {}; // user has no address

console.log( user11?.address?.street ); // undefined (no error)

//For example, ?.() is used to call a function that may not exist.
let userAdmin = {
  admin() {
    console.log("I am admin");
  }
};
let userGuest = {};
userAdmin.admin?.(); // I am admin
userGuest.admin?.(); // nothing happens (no such method)

let key = "firstName";

let user12 = {
  firstName: "John"
};

let user13 = null;

console.log( user12?.[key] ); // John
console.log( user13?.[key] ); // undefined


delete user?.name; // delete user.name if user exists


/*practical example*/

function describeTestCase() {
    console.log("testCase id: " + this.id + ", title: " + this.title + ", status: " + this.status);
}
const testCase2 = {
	id: "18",
	title: "Clicking the toggle",
	status: "pass",
	steps: ["log in", "click the button", "open tab"],
    describeTestCase: describeTestCase
    }



console.log(testCase2);

const testCase3 = {...testCase2};
//changes
testCase3.id = "19";
testCase3.steps.push("log out"); // add a new step to the copy, not the original
console.log(testCase3);
console.log(testCase2);

function describeTestCase1() {
    console.log("testCase id: " + this.id + ", title: " + this.title + ", status: " + this.status);
}
testCase2.describeTestCase(); // testCase id: 18, title: Clicking the toggle, status: pass
testCase3.describeTestCase();

