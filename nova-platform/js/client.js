const currentUser =
JSON.parse(
localStorage.getItem(
"currentUser"
));

if(!currentUser){

window.location.href =
"login.html";

}

document.getElementById(
"clientName"
).innerHTML =
currentUser.name;

const project =
JSON.parse(
localStorage.getItem(
"projectData"
));

if(project){

document.getElementById(
"projectName"
).innerHTML =
project.name;

document.getElementById(
"projectProgress"
).innerHTML =
project.progress;

document.getElementById(
"remainingTime"
).innerHTML =
project.time;

document.getElementById(
"progressBar"
).style.width =
project.progress;

document.getElementById(
"messagesList"
).innerHTML =
`
<div class="message">
${project.message}
</div>
`;

}
