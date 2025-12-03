// ---QUE NO;01---
var itemsArray = [
    { name: "juice", price: 80, quantity: 3 },
    { name: "cookie", price: 30, quantity: 9 },
    { name: "shirt", price: 499, quantity: 1 },
    { name: "pen", price: 70, quantity: 2 }
];

var output = document.getElementById("output");
var grandTotal = 0;

for (var i = 0; i < itemsArray.length; i++) {

    var total = itemsArray[i].price * itemsArray[i].quantity;
    grandTotal += total;

    output.innerHTML +=
        "Item: " + itemsArray[i].name +
        " | Total = " + total + "<br>";
}

output.innerHTML += "<b>GRAND TOTAL = " + grandTotal + "</b><br><hr>";

// ---QUE NO;02---

var user = {
    name: "Sania",
    email: "sania@gmail.com",
    password: "123",
    age: 17,
    gender: "Female",
    city: "Karachi",
    country: "Pakistan"
};

output.innerHTML +=
    "Age Exists: " + ("age" in user) + "<br>";

output.innerHTML +=
    "Country Exists: " + ("country" in user) + "<br>";

output.innerHTML +=
    "FirstName Exists: " + ("firstName" in user) + "<br>";

output.innerHTML +=
    "LastName Exists: " + ("lastName" in user) + "<br><hr>";

// ---QUE NO;03---

function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
}

var s1 = new Student("Ali", 18, "Web");
var s2 = new Student("Ahmed", 19, "Graphic");
var s3 = new Student("Sara", 20, "App Dev");

output.innerHTML +=
    s1.name + " - " + s1.course + "<br>";

output.innerHTML +=
    s2.name + " - " + s2.course + "<br>";

output.innerHTML +=
    s3.name + " - " + s3.course + "<hr>";

// ---QUE NO;04---

var records = [];
function Person(name, gender, education, profession) {
    this.name = name;
    this.gender = gender;
    this.education = education;
    this.profession = profession;
}
function saveData() {
    var name = document.getElementById("name").value;
    var genderBox = document.querySelector('input[name="gender"]:checked');

    if (!genderBox) {
        swal("Error", "Please select gender", "error");
        return;
    }

    var gender = genderBox.value;

    var edu = document.getElementById("edu").value;
    var prof = document.getElementById("prof").value;

    var p = new Person(name, gender, edu, prof);

    var stored = localStorage.getItem("people");
    if (stored !== null) {
        records = JSON.parse(stored);
    }
    records.push(p);
    localStorage.setItem("people", JSON.stringify(records));
    console.log(records);
    swal("Success", "Data successfully saved in localStorage", "success");

}