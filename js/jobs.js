let form=document.getElementById("jobForm");
let list=document.getElementById("jobList");
let jobs=JSON.parse(localStorage.getItem("resumeFitJobs")) || [];
let editId=null;

form.addEventListener("submit",function(event){
event.preventDefault();

let company=document.getElementById("company").value;
let role=document.getElementById("role").value;
let location=document.getElementById("location").value;
let type=document.getElementById("type").value;
let skills=document.getElementById("skills").value;
let description=document.getElementById("description").value;

let job={
    id:editId || Date.now(),
    company:company,
    role:role,
    location:location,
    jobType:type,
    requiredSkills:skills.split(",").map(item=>item.trim()),
    description:description
};

if(editId){
    let index=jobs.findIndex(item=>item.id===editId);
    jobs[index]=job;
    alert("Job updated successfully!");
    editId=null;
}else{
    jobs.push(job);
    alert("Job saved successfully!");
}

localStorage.setItem("resumeFitJobs",JSON.stringify(jobs));
form.reset();
show();

});

function show(){
if(jobs.length===0){
list.innerHTML="<p>No saved jobs available.</p>";
return;
}

list.innerHTML=jobs.map(job=>{
    return `
        <div>
            <h3>${job.role}</h3>
            <p>Company: ${job.company}</p>
            <p>Location: ${job.location}</p>
            <p>Job Type: ${job.jobType}</p>
            <p>Required Skills: ${job.requiredSkills.join(", ")}</p>
            <p>${job.description}</p>
            <button onclick="edit(${job.id})">Edit</button>
            <button onclick="del(${job.id})">Delete</button>
        </div>
        <hr>
    `;
}).join("");

}

function edit(id){
let job=jobs.find(item=>item.id===id);

if(job){
    document.getElementById("company").value=job.company;
    document.getElementById("role").value=job.role;
    document.getElementById("location").value=job.location;
    document.getElementById("type").value=job.jobType;
    document.getElementById("skills").value=job.requiredSkills.join(", ");
    document.getElementById("description").value=job.description;

    editId=id;
}

}

function del(id){
jobs=jobs.filter(job=>job.id!==id);
localStorage.setItem("resumeFitJobs",JSON.stringify(jobs));
show();
}

show();