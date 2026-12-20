/*Static properties and methods; Private and protected properties and methods; Property getters and setters*/

//Static properties and methods;


class User {
    static role = "Customer";

    constructor(name) {
        this.name = name;
    }
}

const user0 = new User("Anna");

console.log(user0.name); // Anna
console.log(User.role);  // Customer
console.log(user0.role); // undefined !!!!!

//static methods 
class User1 {
    static isValidEmail(email) {
        return email.includes("@");
    }
}

console.log(User1.isValidEmail("test@gmail.com")); // true
console.log(User1.isValidEmail("testgmail.com"));  // false

//user counter 
class User2 {
    static count = 0;

    constructor(name) {
        this.name = name;
        User2.count++;
    }

    static getCount() {
        return User2.count;
    }
}
const user1 = new User2("Dmytro");
const user2 = new User2("Alex");
const user3 = new User2("John");

console.log (User2.getCount());

//tasks

class TestCase {
    static framework = "Playwright";
    constructor(title) {
        this.title = title;
    }
    
};

const test11 = new TestCase("Login test");
console.log(test11.title);


console.log(TestCase.framework);

class User3 {
   static isValidEmail(email){
        if (email.includes("@")){
            return true
        }
        return false;
    }
}
console.log(User3.isValidEmail("testgmail.com"));

class TestCase1 {
    static count = 0;
    static getCount(){
        return this.count; // більш правильний варіант якщо клас буде наслідуватись іншими класами - раніше було  return TestCase1.count;
    }
    constructor(id,title){
        this.id = id;
        this.title = title;
        this.constructor.count++; // більш правильний варіант якщо клас буде наслідуватись іншими класами - раніше було TestCase1.count++;
    }
}

const testCase11 = new TestCase1(1,"Login");
const testCase12 = new TestCase1(2,"LogOut");
const testCase13 = new TestCase1(3,"SignIn");

console.log(TestCase1.getCount());

//Private and protected properties and methods

class User4 {
    #hidePassword;
    constructor(name, password, hidePassword) {
        this.name = name;
        this._password = password;
        this.#hidePassword = hidePassword;
    }
    #validatePassword() {
        return this.#hidePassword.length >= 6;
    }
    login(){
        if (this.#validatePassword){
            console.log("Login success")
        } else {console.log("Access denied")}
    }
}

const user4 = new User4("Dmytro", "123456");

console.log(user4.name);     // Dmytro
console.log(user4._password); // 123456 - Everybody can change the password because _ is not restricted, but warning that _password is protected
console.log(user4.hidePassword); //undefined

//Property getters and setters
//get
class User5 {
    constructor(name) {
        this._name = name;
    }

    get name() {
        return this._name;
    }
}

const user5 = new User5("Alex");
console.log(user5.name); // Alex

//set

class User6 {
    constructor(name) {
        this._name = name;
    }
    get name (){
        return this._name;
    }
    set name(value) {
        if (value.length < 2) {
            console.log("Name is too short");
            return;
        }

        this._name = value;
    }
}

const user6 = new User6("Petro");

user6.name = "Vasul";

console.log(user6.name); // Dmytro

////tasks from AI

class TestSuite {
    #results = [];
    static fromJSON(json){
        const suite = new TestSuite();
        const data = JSON.parse(json);
        data.forEach(element => {
            suite.add(element);
        });
        return suite;
        


    };

    add(test) {
        if(test.status === "Passed" || test.status === "Failed"){
         this.#results.push({id: test.id, status: test.status})   
        };
    };

    get passRate(){
        if(this.#results.length === 0) {
            return 0;
        } 
        const passed = this.#results.filter (item => item.status === "Passed").length
        return (passed / this.#results.length) * 100;
    }
    

};

//Testing 
const json = `[
    { "id": 1, "status": "Passed" },
    { "id": 2, "status": "Failed" },
    { "id": 3, "status": "Passed" },
    { "id": 4, "status": "Passed" }
]`;

// Створюємо TestSuite із JSON
const suite = TestSuite.fromJSON(json);

// Перевіряємо passRate
console.log(suite.passRate); // 75

// Перевіряємо додавання нового тесту
suite.add({ id: 5, status: "Failed" });

console.log(suite.passRate); // 60

// Перевіряємо порожній TestSuite
const emptySuite = TestSuite.fromJSON("[]");

console.log(emptySuite.passRate); // 0



