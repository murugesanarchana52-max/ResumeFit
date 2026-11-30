let form=document.getElementById("searchForm");
let input=document.getElementById("searchInput");
let loadBtn=document.getElementById("loadJobs");
let loading=document.getElementById("loadingMessage");
let results=document.getElementById("jobResults");

let allJobs=[];

input.addEventListener("input",function(){
sessionStorage.setItem("searchKeyword",input.value);
});

input.value=sessionStorage.getItem("searchKeyword") || "";

async function fetchJobs(searchTerm=""){
loading.textContent="Loading jobs...";
results.innerHTML="";

try{
    if(allJobs.length===0){
        let response=await fetch("https://remotive.com/api/remote-jobs");

        if(!response.ok){
            throw new Error("Unable to fetch jobs");
        }

        let data=await response.json();
        allJobs=data.jobs || [];
    }

    let keyword=searchTerm.toLowerCase();

    let filtered=allJobs.filter(job=>{
        return job.title.toLowerCase().includes(keyword) ||
        job.description.toLowerCase().includes(keyword);
    });

    loading.textContent="";

    if(filtered.length===0){
        results.textContent="No jobs found.";
        return;
    }

    show(filtered.slice(0,10));

}catch(error){
    loading.textContent="";
    results.textContent="Unable to load jobs. Showing locally saved jobs.";
    local();
}

}

function show(jobs){
results.innerHTML="";

jobs.forEach(job=>{
    let card=document.createElement("div");

    let title=document.createElement("h3");
    title.textContent=job.title;

    let company=document.createElement("p");
    company.textContent="Company: "+job.company_name;

    let location=document.createElement("p");
    location.textContent="Location: "+job.candidate_required_location;

    let type=document.createElement("p");
    type.textContent="Job Type: "+job.job_type;

    let description=document.createElement("p");
    description.textContent=job.description
        ? job.description.replace(/<[^>]*>/g,"").slice(0,200)+"..."
        : "No description available.";

    let link=document.createElement("a");
    link.textContent="View Job";
    link.href=job.url;
    link.target="_blank";
    link.rel="noopener noreferrer";

    card.appendChild(title);
    card.appendChild(company);
    card.appendChild(location);
    card.appendChild(type);
    card.appendChild(description);
    card.appendChild(link);

    results.appendChild(card);
});

}

function local(){
let saved=JSON.parse(localStorage.getItem("resumeFitJobs")) || [];

if(saved.length===0){
    results.textContent="No locally saved jobs available.";
    return;
}

saved.forEach(job=>{
    let card=document.createElement("div");

    let title=document.createElement("h3");
    title.textContent=job.role;

    let company=document.createElement("p");
    company.textContent="Company: "+job.company;

    let location=document.createElement("p");
    location.textContent="Location: "+job.location;

    card.appendChild(title);
    card.appendChild(company);
    card.appendChild(location);

    results.appendChild(card);
});

}

form.addEventListener("submit",function(event){
event.preventDefault();

let searchTerm=input.value.trim();
fetchJobs(searchTerm);

});

loadBtn.addEventListener("click",function(){
fetchJobs();
});

fetchJobs();