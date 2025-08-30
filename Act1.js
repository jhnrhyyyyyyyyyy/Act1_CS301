let string = prompt("Enter a string:");
string = string.toLocaleLowerCase();
let revString = string.split("").reverse().join("");

if (string ===revString) {
    console.log("Palindrome")
} else {
    console.log("Not a Palindrome")
}