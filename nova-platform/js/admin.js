function saveProject(){

const project = {

name:
document.getElementById(
"projectNameInput"
).value,

progress:
document.getElementById(
"progressInput"
).value,

time:
document.getElementById(
"timeInput"
).value,

message:
document.getElementById(
"messageInput"
).value

};

localStorage.setItem(
"projectData",
JSON.stringify(project)
);

alert(
"Projet sauvegardé"
);

}
