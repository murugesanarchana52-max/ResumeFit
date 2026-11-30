let form=document.getElementById("form");

form.addEventListener("submit",function(event){
event.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let phone=document.getElementById("phone").value;
let objective=document.getElementById("objective").value;
let skills=document.getElementById("skills").value;
let education=document.getElementById("education").value;
let projects=document.getElementById("projects").value;
let internship=document.getElementById("internship").value;

let data={
    name:name,
    email:email,
    phone:phone,
    objective:objective,
    skills:skills.split(",").map(item=>item.trim()),
    education:education,
    projects:projects,
    internship:internship
};

localStorage.setItem("resumeFitData",JSON.stringify(data));
show(data);

setTimeout(function(){
    alert("Resume information saved successfully!");
},500);

});

function show(data){
let preview=document.getElementById("data");

preview.innerHTML=`
    <h3>${data.name}</h3>
    <p>Email: ${data.email}</p>
    <p>Phone: ${data.phone}</p>
    <h4>Career Objective</h4>
    <p>${data.objective}</p>
    <h4>Skills</h4>
    <p>${data.skills.join(", ")}</p>
    <h4>Education</h4>
    <p>${data.education}</p>
    <h4>Projects</h4>
    <p>${data.projects || "Not provided"}</p>
    <h4>Internship</h4>
    <p>${data.internship || "Not provided"}</p>
`;

}

function load(){
let saved=JSON.parse(localStorage.getItem("resumeFitData"));

if(saved){
    document.getElementById("name").value=saved.name;
    document.getElementById("email").value=saved.email;
    document.getElementById("phone").value=saved.phone;
    document.getElementById("objective").value=saved.objective;
    document.getElementById("skills").value=saved.skills.join(", ");
    document.getElementById("education").value=saved.education;
    document.getElementById("projects").value=saved.projects;
    document.getElementById("internship").value=saved.internship;

    show(saved);
}

}

load();