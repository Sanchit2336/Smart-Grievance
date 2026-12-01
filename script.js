const KEY="smartGrievanceComplaints";
function getData(){return JSON.parse(localStorage.getItem(KEY)||"[]")}
function saveData(x){localStorage.setItem(KEY,JSON.stringify(x))}
function makeId(){const d=new Date();const ds=d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0");return `SG-${ds}-${Math.floor(1000+Math.random()*9000)}`}
document.getElementById("complaintForm").addEventListener("submit",e=>{
 e.preventDefault(); const f=new FormData(e.target); const item={id:makeId(),name:f.get("name"),email:f.get("email"),phone:f.get("phone"),category:f.get("category"),location:f.get("location"),title:f.get("title"),description:f.get("description"),priority:f.get("priority"),status:"Pending",created:new Date().toISOString()};
 const data=getData();data.unshift(item);saveData(data);e.target.reset();
 const box=document.getElementById("submitResult");box.classList.remove("hidden");box.innerHTML=`<strong>Complaint submitted successfully.</strong><br>Your Complaint ID is <b>${item.id}</b>. Save this ID to track your complaint.`;
 updateStats(); renderTable();
 location.hash="submit";
});
function statusClass(s){return s.toLowerCase().replace(" ","")}
function trackComplaint(){
 const id=document.getElementById("trackId").value.trim().toUpperCase(); const x=getData().find(a=>a.id===id); const out=document.getElementById("trackResult");
 if(!x){out.innerHTML='<div class="card" style="margin-top:18px">No complaint found. Please check the Complaint ID.</div>';return}
 out.innerHTML=`<div class="card track-result"><div class="ticket-head"><div><span class="eyebrow">${x.id}</span><h3>${x.title}</h3></div><span class="badge ${statusClass(x.status)}">${x.status}</span></div><p><b>Category:</b> ${x.category} &nbsp; <b>Location:</b> ${x.location}</p><p>${x.description}</p><hr><small>Submitted: ${new Date(x.created).toLocaleString()}</small></div>`;
}
function updateStats(){
 const d=getData(); const counts={Total:d.length,Pending:0,"In Progress":0,Resolved:0};d.forEach(x=>counts[x.status]++);
 ["total","pending","progress","resolved"].forEach((id,i)=>document.getElementById(id).textContent=[counts.Total,counts.Pending,counts["In Progress"],counts.Resolved][i]);
 document.getElementById("totalHome").textContent=counts.Total;document.getElementById("pendingHome").textContent=counts.Pending;document.getElementById("resolvedHome").textContent=counts.Resolved;
}
function renderTable(){
 const q=(document.getElementById("search").value||"").toLowerCase();const filter=document.getElementById("statusFilter").value;
 const d=getData().filter(x=>(filter==="All"||x.status===filter)&&`${x.id} ${x.name} ${x.category} ${x.title}`.toLowerCase().includes(q));
 const tb=document.getElementById("complaintTable");
 tb.innerHTML=d.length?d.map(x=>`<tr><td><b>${x.id}</b></td><td>${x.name}</td><td>${x.category}</td><td>${x.title}</td><td>${x.priority}</td><td><span class="badge ${statusClass(x.status)}">${x.status}</span></td><td><button onclick="advanceStatus('${x.id}')">Update</button></td></tr>`).join(""):`<tr><td colspan="7" style="text-align:center;padding:35px">No complaints found.</td></tr>`;
}
function advanceStatus(id){
 const d=getData();const x=d.find(a=>a.id===id);if(!x)return;
 x.status=x.status==="Pending"?"In Progress":x.status==="In Progress"?"Resolved":"Resolved";saveData(d);updateStats();renderTable();
}
updateStats();renderTable();
