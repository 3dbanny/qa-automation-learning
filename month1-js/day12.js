/*Classes: Class basic syntax; Class inheritance*/

class User {

  constructor(name) {
    this.name = name;
  }

  sayHi() {
    console.log(this.name);
  }

}

// Usage:
let user = new User("John"); //create new object

user.sayHi();
console.log(user)

// Getters/setters
// Just like literal objects, classes may include getters/setters, computed properties etc.


//Class inheritance - наслідування класів

class Car {

  constructor(brand,model,year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
  }
    getInfo() {
      console.log(this.brand, this.model + ",", this.year)
    }
  
}

const car1 = new Car("Toyota", "Camry" , 2022);

car1.getInfo();

// Toyota Camry, 2022

class Employee {
  constructor(name,salary){
    this.name = name;
    this.salary = salary;
  }

}

class Manager extends Employee {
  constructor(name,salary,department){
    super(name,salary);
    this.department = department;
  }
}

const newManager = new Manager("Miker",2000,"HR");
console.log(newManager.name,newManager.salary,newManager.department );

//tasks from AI

class TestCase {
  constructor(id,title,status){
    this.id = id;
    this.title = title;
    this.status = status;
  }
  run(){
    console.log(`Running test: ${this.title}`)
  }
}

class ApiTestCase extends TestCase {
  constructor(id,title,status, endpoint) {
    super(id,title,status);
    this.endpoint = endpoint;
  }
  
}

const test1 = new TestCase(
    1,
    "Login test",
    "Not run"
);

const apiTest1 = new ApiTestCase(
    2,
    "Get users test",
    "Not run",
    "/api/users"
);


console.log(test1.id);
console.log(test1.title);
test1.run();

console.log(apiTest1.id);
console.log(apiTest1.title);
console.log(apiTest1.endpoint);
apiTest1.run();