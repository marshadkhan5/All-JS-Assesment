// Section 1: JavaScript Basics (1–5)
// 1.	JavaScript kya hoti hai? 2 lines mein explain karo.
// 2.	JavaScript ka use kaha kaha hota hai? 3 examples do.
// 3.	Browser JavaScript ko kaise run karta hai?
// 4.	JavaScript ek compiled language hai ya interpreted?
// 5.	Ek simple "Hello World" program likho.

// 🟢 Section 2: Interpreter vs Compiler (6–10)
// 1.	Interpreter kya hota hai?
// 2.	Compiler kya hota hai?
// 3.	JavaScript interpreter-based kyun kehlati hai?
// 4.	Interpreter aur compiler mein 2 differences likho.
// 5.	Kaunsi language compiler use karti hai? (example do)

// 🟡 Section 3: Variables (var, let, const) (11–20)
// 1.	Variable kya hota hai?
// 2.	var, let, aur const mein basic difference kya hai?
// 3.	var ka scope kya hota hai?
// 4.	let ka scope kya hota hai?
// 5.	const ka use kab karte hain?
// 6.	Kya const variable ko reassign kar sakte hain?
// 7.	Output kya hoga?

var x = 10;
var x = 20;
console.log(x);
// 1.	Output kya hoga?
let y = 10;
y = 15;
console.log(y);
// 1.	Error identify karo:
// const z = 5;
// z = 10;

// 🟡 Section 4: Data Types (21–28)
// 1.	JavaScript mein kitne types ke data types hote hain?
// 2.	Primitive data types ke naam likho.
// 3.	string kya hoti hai? Example do.
// 4.	number data type kya hai?
// 5.	boolean kya hota hai?
// 6.	null aur undefined mein difference kya hai?
// 7.	Object kya hota hai?
// 8.	Array kya hota hai? Example do.

// 🟡 Section 5: typeof (29–32)
// 1.	typeof operator kya karta hai?
// 2.	Output kya hoga?
console.log(typeof "Hello");
// 1.	Output kya hoga?
// typeof 123
// 1.	Output kya hoga?
console.log(typeof 123);
// 1.	Output kya hoga?
console.log(typeof null);

// 🟠 Section 6: Truthy & Falsy (33–37)
// 1.	Truthy value kya hoti hai?
// 2.	Falsy values ke naam likho (kam se kam 5).
// 3.	Output kya hoga?
if (0) {
    console.log("Yes");
} else {
    console.log("No");
}
// 1.	Output kya hoga?
if ("Hello") {
    console.log("True");
}
// 1.	false, 0, "" — kya yeh truthy hain ya falsy?

// 🟠 Section 7: Operators (38–42)
// 1.	Arithmetic operators ke naam likho.
// 2.	Output kya hoga?
let a = 5 + 3 * 2;
console.log(a);
// 1.	= aur == mein difference kya hai?
// 2.	=== ka use kyun hota hai?
// 3.	Output kya hoga?
console.log(5 == "5");

// 🔵 Section 8: Comparison Operators (43–45)
// 1.	Comparison operators ke naam likho.
// 2.	Output kya hoga?
console.log(10 > 5)
// 1.	Output kya hoga?
console.log(10 === "10");

// 🔵 Section 9: Logical Operators (46–48)
// 1.	Logical operators ke naam likho.
// 2.	Output kya hoga?
console.log(true && false);
// 1.	Output kya hoga?
console.log(true || false);

// 🔴 Section 10: Increment / Decrement (49–50)
// 1.	Output kya hoga?
let z = 5;
z++;
console.log(z);
// 1.	Output kya hoga?
let b = 5;
console.log(++b);

