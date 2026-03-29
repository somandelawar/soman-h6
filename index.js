// ----------- PART 1: LOGIN -----------

let username = prompt("Username (admin or guest):");




let password = prompt("Password (0000):");

if ((username === "admin" || username === "guest") && password === "0000") {







    alert("Login successful!");
} else {
    alert("Invalid login");
    throw "STOP";
}

// ----------- PART 2: MOVIE PACKAGE -----------

let name = prompt("Your name:");

let movieType = prompt("Movie type: standard, 3D, IMAX");




movieType = movieType.toLowerCase();

let price = 0;
if (movieType === "standard") price = 5;





else if (movieType === "3d") price = 7;
else if (movieType === "imax") price = 10;
else {
    alert("Invalid movie type");
    throw "STOP";
}

let tickets = Number(prompt("How many tickets?"));
let ticketCost = tickets * price;

let wantSnacks = prompt("Snacks? (yes/no)").toLowerCase();




let snackCost = wantSnacks === "yes" ? tickets * 3 : 0;

let discount = tickets > 3 ? (ticketCost + snackCost) * 0.15 : 0;





let finalTotal = ticketCost + snackCost - discount;

// ----------- PART 3: SPLIT PAYMENT -----------

let people = Number(prompt("Split between (1, 2, 4):"));




let serviceType = prompt("Service: none, small, high").toLowerCase();

let serviceRate = 0;
if (serviceType === "none") serviceRate = 0;
else if (serviceType === "small") serviceRate = 0.05;




else if (serviceType === "high") serviceRate = 0.10;




else {
    alert("Invalid service");
    throw "STOP";
}

let serviceFee = finalTotal * serviceRate;
let finalWithFee = finalTotal + serviceFee;



let perPerson = finalWithFee / people;

// ----------- OUTPUT -----------

alert(
"Hello " + name + "!\n\n" +

"Movie: " + movieType.toUpperCase() + "\n\n" +

"Ticket Cost: $" + ticketCost + "\n" +
"Snacks: $" + snackCost + "\n" +




"Discount: $" + discount.toFixed(2) + "\n\n" +

"Service Fee: $" + serviceFee.toFixed(2) + "\n" +




"Final Total: $" + finalWithFee.toFixed(2) + "\n\n" +

"Each person pays: $" + perPerson.toFixed(2)
);