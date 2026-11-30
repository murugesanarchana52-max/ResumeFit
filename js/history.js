let analyses=JSON.parse(localStorage.getItem("resumeFitAnalyses")) || [];

let list=document.getElementById("list");
let search=document.getElementById("search");
let match=document.getElementById("match");
let role=document.getElementById("role");
let sort=document.getElementById("sort");

function load(){
let roles=[...new Set(analyses.map(item=>item.jobRole))];

roles.forEach(item=>{
    let option=document.createElement("option");
    option.value=item;
    option.textContent=item;
    role.appendChild(option);
});

}

function show(){
let filtered=[...analyses];
let keyword=search.value.toLowerCase();

filtered=filtered.filter(item=>{
    return item.jobRole.toLowerCase().includes(keyword) ||
    item.company.toLowerCase().includes(keyword);
});

if(role.value!=="all"){
    filtered=filtered.filter(item=>item.jobRole===role.value);
}

if(match.value==="high"){
    filtered=filtered.filter(item=>item.matchPercentage>70);
}else if(match.value==="medium"){
    filtered=filtered.filter(item=>item.matchPercentage>=40 && item.matchPercentage<=70);
}else if(match.value==="low"){
    filtered=filtered.filter(item=>item.matchPercentage<40);
}

if(sort.value==="newest"){
    filtered.sort((a,b)=>b.id-a.id);
}else if(sort.value==="oldest"){
    filtered.sort((a,b)=>a.id-b.id);
}else if(sort.value==="highest"){
    filtered.sort((a,b)=>b.matchPercentage-a.matchPercentage);
}else if(sort.value==="lowest"){
    filtered.sort((a,b)=>a.matchPercentage-b.matchPercentage);
}

list.innerHTML="";

if(filtered.length===0){
    list.textContent="No analysis history found.";
    return;
}

filtered.forEach(item=>{
    let card=document.createElement("div");

    let title=document.createElement("h3");
    title.textContent=item.jobRole;

    let company=document.createElement("p");
    company.textContent="Company: "+item.company;

    let percentage=document.createElement("p");
    percentage.textContent="Match Percentage: "+item.matchPercentage+"%";

    let date=document.createElement("p");
    date.textContent="Date: "+item.date;

    let view=document.createElement("button");
    view.textContent="View";

    view.addEventListener("click",function(){
        alert(
            "Job Role: "+item.jobRole+
            "\nCompany: "+item.company+
            "\nMatch Percentage: "+item.matchPercentage+"%"+
            "\nMatching Skills: "+item.matchingSkills.join(", ")+
            "\nMissing Skills: "+item.missingSkills.join(", ")+
            "\nAdditional Skills: "+item.additionalSkills.join(", ")+
            "\nDate: "+item.date
        );
    });

    let del=document.createElement("button");
    del.textContent="Delete";

    del.addEventListener("click",function(){
        remove(item.id);
    });

    card.appendChild(title);
    card.appendChild(company);
    card.appendChild(percentage);
    card.appendChild(date);
    card.appendChild(view);
    card.appendChild(del);

    list.appendChild(card);
});

}

function remove(id){
let confirmDelete=confirm("Are you sure you want to delete this analysis?");

if(confirmDelete){
    analyses=analyses.filter(item=>item.id!==id);
    localStorage.setItem("resumeFitAnalyses",JSON.stringify(analyses));
    show();
}

}

search.addEventListener("input",show);
match.addEventListener("change",show);
role.addEventListener("change",show);
sort.addEventListener("change",show);

load();
show();