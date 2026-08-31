// CREATE ADMIN ACCOUNT

let users =
JSON.parse(
localStorage.getItem(
"users"
)) || [];

const adminExists =
users.find(
user =>
user.email === "abdelkadermouissat079@gmail.com"
);

if(!adminExists){

users.push({

id: 1,

name: "Administrator",

email: "abdelkadermouissat079@gmail.com",

password: "maek7@2026",

role: "admin",

projects: [],

messages: [],

notifications: []

});

localStorage.setItem(
"users",
JSON.stringify(users)
);

}
// REGISTER

const registerForm =
document.getElementById(
"registerForm"
);

if(registerForm){

registerForm.addEventListener(
"submit",
function(e){

e.preventDefault();

const name =
document.getElementById(
"registerName"
).value;

const email =
document.getElementById(
"registerEmail"
).value;

const password =
document.getElementById(
"registerPassword"
).value;

const role =
document.getElementById(
"registerRole"
).value;

let users =
JSON.parse(
localStorage.getItem(
"users"
)) || [];

const existingUser =
users.find(
user => user.email === email
);

if(existingUser){

alert(
"Compte déjà existant"
);

return;

}

const user = {

id: Date.now(),

name,
email,
password,
role,

projects: [],

messages: [],

notifications: []

};

users.push(user);

localStorage.setItem(
"users",
JSON.stringify(users)
);

alert(
"Compte créé avec succès"
);

window.location.href =
"login.html";

});

}


// LOGIN

const loginForm =
document.getElementById(
"loginForm"
);

if(loginForm){

loginForm.addEventListener(
"submit",
function(e){

e.preventDefault();

const email =
document.getElementById(
"loginEmail"
).value;

const password =
document.getElementById(
"loginPassword"
).value;

let users =
JSON.parse(
localStorage.getItem(
"users"
)) || [];

const user =
users.find(
u =>
u.email === email &&
u.password === password
);

if(!user){

alert(
"Email ou mot de passe incorrect"
);

return;

}

localStorage.setItem(
"currentUser",
JSON.stringify(user)
);
if(user.role === "admin"){

window.location.href =
"admin.html";

}

else if(
user.role === "client"
){

window.location.href =
"client.html";

}

else if(
user.role === "employee"
){

window.location.href =
"employee.html";

}
});

}
