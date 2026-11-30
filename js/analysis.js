let form=document.getElementById("form");
let job=document.getElementById("job");

let resume=JSON.parse(localStorage.getItem("resumeFitData"));
let jobs=JSON.parse(localStorage.getItem("resumeFitJobs")) || [];
let analyses=JSON.parse(localStorage.getItem("resumeFitAnalyses")) || [];

function load(){
jobs.forEach(item=>{
let option=document.createElement("option");
option.value=item.id;
option.textContent=item.role+" - "+item.company;
job.appendChild(option);
});
}

load();

form.addEventListener("submit",function(event){
event.preventDefault();

if(!resume){
    alert("Please save your resume information first.");
    return;
}

let selectedId=Number(job.value);
let selected=jobs.find(item=>item.id===selectedId);

if(!selected){
    alert("Please select a job description.");
    return;
}

let resumeSkills=resume.skills.map(skill=>skill.toLowerCase());
let required=selected.requiredSkills.map(skill=>skill.toLowerCase());

resumeSkills=[...new Set(resumeSkills)];
required=[...new Set(required)];

let matching=required.filter(skill=>resumeSkills.includes(skill));
let missing=required.filter(skill=>!resumeSkills.includes(skill));
let additional=resumeSkills.filter(skill=>!required.includes(skill));

let percentage=0;

if(required.length>0){
    percentage=Math.round((matching.length/required.length)*100);
}

document.getElementById("match").textContent="Match Percentage: "+percentage+"%";
document.getElementById("matching").textContent=matching.join(", ") || "No matching skills";
document.getElementById("missing").textContent=missing.join(", ") || "No missing skills";
document.getElementById("additional").textContent=additional.join(", ") || "No additional skills";

let analysis={
    id:Date.now(),
    jobRole:selected.role,
    company:selected.company,
    matchPercentage:percentage,
    matchingSkills:matching,
    missingSkills:missing,
    additionalSkills:additional,
    date:new Date().toLocaleDateString()
};

analyses.push(analysis);

localStorage.setItem("resumeFitAnalyses",JSON.stringify(analyses));

alert("Resume analysis completed successfully!");

});