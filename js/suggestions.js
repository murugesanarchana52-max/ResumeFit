let skillSuggestions={
html:"Learn HTML basics and semantic elements.",
css:"Practice CSS layouts, selectors and responsive design.",
javascript:"Learn JavaScript functions, arrays and DOM manipulation.",
python:"Practice Python programming and basic concepts.",
sql:"Learn SQL queries and database operations.",
django:"Learn Django models, views and templates.",
react:"Learn React components and state management."
};

let analyses=JSON.parse(localStorage.getItem("resumeFitAnalyses")) || [];
let suggestions=JSON.parse(localStorage.getItem("resumeFitSuggestions")) || [];
let list=document.getElementById("list");

function show(){
if(analyses.length===0){
list.innerHTML="<p>Please complete a resume analysis first.</p>";
return;
}

let latest=analyses[analyses.length-1];
let missing=latest.missingSkills;

if(missing.length===0){
    list.innerHTML="<p>No missing skills. Your skills match all listed requirements.</p>";
    return;
}

list.innerHTML=missing.map(skill=>{
    let suggestion=skillSuggestions[skill] || "Explore learning resources for this skill.";
    let completed=suggestions.includes(skill);

    return `
        <div>
            <h3>${skill}</h3>
            <p>${suggestion}</p>
            <p>Status: ${completed ? "Completed" : "Not Completed"}</p>
            <button onclick="update('${skill}')">
                ${completed ? "Mark as Not Completed" : "Mark as Completed"}
            </button>
        </div>
        <hr>
    `;
}).join("");

}

function update(skill){
if(suggestions.includes(skill)){
suggestions=suggestions.filter(item=>item!==skill);
}else{
suggestions.push(skill);
}

localStorage.setItem("resumeFitSuggestions",JSON.stringify(suggestions));
show();

}

show();