import { getStoredData } from "./storage.js";

function clock(){
let date=new Date();
let time=date.toLocaleTimeString();
document.getElementById("clock").innerHTML=time;
}

clock();
setInterval(clock,1000);

let analyses=getStoredData("resumeFitAnalyses");
let jobs=getStoredData("resumeFitJobs");

function dash(){
document.getElementById("total").innerHTML=analyses.length;

if(analyses.length>0){
    let latest=analyses[analyses.length-1];
    document.getElementById("latest").innerHTML=latest.matchPercentage+"%";
}else{
    document.getElementById("latest").innerHTML="0%";
}

if(analyses.length>0){
    let high=Math.max(...analyses.map(item=>item.matchPercentage));
    document.getElementById("highest").innerHTML=high+"%";
}else{
    document.getElementById("highest").innerHTML="0%";
}

document.getElementById("saved").innerHTML=jobs.length;

}

function show(){
let list=document.getElementById("analysisList");

if(analyses.length===0){
    list.innerHTML="<p>No analysis records found.</p>";
    return;
}

let recent=analyses.slice(-3).reverse();

list.innerHTML=recent.map(item=>{
    return `<div><h3>${item.jobRole}</h3><p>Match Percentage: ${item.matchPercentage}%</p></div><hr>`;
}).join("");

}

function roles(){
let list=document.getElementById("jobRoles");

if(analyses.length===0){
    list.innerHTML="<p>No job roles available.</p>";
    return;
}

let recent=analyses.slice(-5).reverse();

list.innerHTML=recent.map(item=>{
    return `<p>${item.jobRole}</p>`;
}).join("");

}

dash();
show();
roles();