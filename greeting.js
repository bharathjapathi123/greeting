let greeting = '{"greetText":"Wishing that the new year will bring joy, love, peace, and happiness to you.","from":"Rahul","to":"Varakumar"}';

let greetingCardContainerEl = document.getElementById("greetingCardContainer");
let greetingObject = JSON.parse(greeting);


let fromId = document.getElementById("from");
let toId = document.getElementById("to");

fromId.textContent = "From: " + greetingObject.from;
toId.textContent = "To: " + greetingObject.to;

let greetTextEl = document.getElementById("greetText");
greetTextEl.textContent = greetingObject.greetText;