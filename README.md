# Dynamic New Year Greeting Card

## Overview

The Dynamic New Year Greeting Card is a simple web application that generates a personalized New Year greeting card using data stored in a JSON object. The project demonstrates DOM manipulation, JSON parsing, and responsive UI design using HTML, CSS, JavaScript, and Bootstrap.

## Features

* Displays a personalized New Year greeting message
* Dynamically loads sender and receiver names
* Parses data from a JSON string
* Attractive festive background design
* Responsive layout using Bootstrap
* Clean and user-friendly interface

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Bootstrap 4

## Project Structure

├── index.html
├── greeting.css
├── greeting.js
└── README.md

## How It Works

1. Greeting details are stored in a JSON string.
2. JavaScript converts the JSON string into a JavaScript object using `JSON.parse()`.
3. The sender name, receiver name, and greeting message are extracted.
4. These values are dynamically displayed on the greeting card using DOM manipulation.

## JSON Example

```javascript
let greeting = '{
    "greetText":"Wishing that the new year will bring joy, love, peace, and happiness to you.",
    "from":"Rahul",
    "to":"Varakumar"
}';
```

## Learning Outcomes

* Understanding JSON parsing
* DOM manipulation with JavaScript
* Dynamic content rendering
* Responsive web design
* Working with Bootstrap utility classes

## Future Enhancements

* Add custom greeting input fields
* Support multiple greeting card themes
* Allow users to download the greeting card
* Add animations and transitions
* Enable image uploads and customization



This project is created for learning and educational purposes.
