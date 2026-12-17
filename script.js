const STORAGE_KEY = "taskflow_student_tasks_v1";
let tasks = loadTasks();
let activeFilter = "all";
const $ = (id) => document.getElementById(id);
const dialog = $("taskDialog");

function loadTasks() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}
function saveTasks() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function dateOnly(value) { return new Date(value + "T00:00:00"); }
function todayISO() {
  const d = new Date(); const offset = d.getTimezoneOffset();
  return new Date(d.getTime() - offset * 60000).toISOString().slice(0,10);
}
function prettyDate(value) {
  if (!value) return "No due date";
  return dateOnly(value).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
}
function statusName(status) { return ({pending:"To do",progress:"In progress",done:"Completed"})[status] || "To do"; }
function toast(message) {
  $("toast").textContent = message; $("toast").classList.add("show");
  clearTimeout(toast.timer); toast.timer = setTimeout(()=>$("toast").classList.remove("show"),2200);
}
function render() {
  const counts = {
    all: tasks.length,
    pending: tasks.filter(t=>t.status==="pending").length,
    progress: tasks.filter(t=>t.status==="progress").length,
    done: tasks.filter(t=>t.status==="done").length
  };
  $("totalCount").textContent=counts.all; $("todoCount").textContent=counts.pending;
  $("progressCount").textContent=counts.progress; $("doneCount").textContent=counts.done;
  $("navAll").textContent=counts.all;
  const query=$("searchInput").value.trim().toLowerCase();
  const priority=$("priorityFilter").value;
  let visible=tasks.filter(t=>{
    const filterOK = activeFilter==="all" || (activeFilter==="today" ? t.dueDate===todayISO() && t.status!=="done" : t.status===activeFilter);
    const searchOK = (t.title+" "+(t.description||"")).toLowerCase().includes(query);
    return filterOK && searchOK && (priority==="all" || t.priority===priority);
  });
  const sort=$("sortSelect").value;
  visible.sort((a,b)=> sort==="newest" ? b.createdAt-a.createdAt : sort==="priority" ? ({High:0,Medium:1,Low:2}[a.priority]-({High:0,Medium:1,Low:2}[b.priority])) : (a.dueDate||"9999").localeCompare(b.dueDate||"9999"));
  const titles={all:"All tasks",today:"Due today",pending:"To do",progress:"In progress",done:"Completed"};
  $("listTitle").textContent=titles[activeFilter];
  $("listSubtitle").textContent=`Showing ${visible.length} of ${tasks.length} task${tasks.length===1?"":"s"}.`;
  document.querySelectorAll(".nav-item").forEach(btn=>btn.classList.toggle("active",btn.dataset.filter===activeFilter));
  $("taskList").innerHTML=visible.map(t=>{
    const overdue=t.status!=="done" && t.dueDate && t.dueDate<todayISO();
    return `<article class="task-row">
      <button class="check-btn ${t.status==="done"?"checked":""}" data-action="toggle" data-id="${t.id}" aria-label="Mark task ${t.status==="done"?"incomplete":"complete"}">${t.status==="done"?"✓":""}</button>
      <div class="task-main"><div class="task-title" style="${t.status==="done"?"text-decoration:line-through;color:#a4a6b3":""}">${escapeHTML(t.title)}</div>
      ${t.description?`<div class="task-desc">${escapeHTML(t.description)}</div>`:""}
      <div class="task-meta"><span class="pill">${statusName(t.status)}</span><span class="pill priority-${t.priority.toLowerCase()}">${t.priority} priority</span></div></div>
      <div class="due ${overdue?"overdue":""}">${overdue?"Overdue · ":"Due "}${prettyDate(t.dueDate)}</div>
      <div class="task-actions"><button class="icon-btn" data-action="edit" data-id="${t.id}" aria-label="Edit task">✎</button><button class="icon-btn" data-action="delete" data-id="${t.id}" aria-label="Delete task">⌫</button></div>
    </article>`;
  }).join("");
  $("emptyState").style.display=visible.length?"none":"block";
  $("taskList").style.display=visible.length?"block":"none";
}
function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function openForm(task=null) {
  $("taskForm").reset();
  $("taskId").value=task?task.id:"";
  $("dialogTitle").textContent=task?"Edit task":"Create a task";
  $("taskTitle").value=task?task.title:"";
  $("taskDescription").value=task?task.description||"":"";
  $("taskDate").value=task?task.dueDate:todayISO();
  $("taskPriority").value=task?task.priority:"Medium";
  $("taskStatus").value=task?task.status:"pending";
  dialog.showModal(); $("taskTitle").focus();
}
function closeForm(){dialog.close();}
["addTaskTop","addTaskInline","emptyAdd"].forEach(id=>$(id).addEventListener("click",()=>openForm()));
$("closeDialog").addEventListener("click",closeForm);
$("cancelDialog").addEventListener("click",closeForm);
dialog.addEventListener("click",e=>{if(e.target===dialog)closeForm();});
$("taskForm").addEventListener("submit",e=>{
  e.preventDefault();
  const id=$("taskId").value;
  const existing=tasks.find(t=>t.id===id);
  const task={id:id||String(Date.now()),title:$("taskTitle").value.trim(),description:$("taskDescription").value.trim(),dueDate:$("taskDate").value,priority:$("taskPriority").value,status:$("taskStatus").value,createdAt:existing?existing.createdAt:Date.now()};
  if(!task.title||!task.dueDate){toast("Please complete the required fields.");return;}
  if(existing) tasks=tasks.map(t=>t.id===id?task:t); else tasks.push(task);
  saveTasks();render();closeForm();toast(existing?"Task updated.":"Task added successfully.");
});
$("taskList").addEventListener("click",e=>{
  const button=e.target.closest("button[data-action]"); if(!button)return;
  const task=tasks.find(t=>t.id===button.dataset.id); if(!task)return;
  const action=button.dataset.action;
  if(action==="toggle"){task.status=task.status==="done"?"pending":"done";saveTasks();render();toast(task.status==="done"?"Task completed!":"Task moved to To do.");}
  if(action==="edit")openForm(task);
  if(action==="delete" && confirm(`Delete "${task.title}"?`)){tasks=tasks.filter(t=>t.id!==task.id);saveTasks();render();toast("Task deleted.");}
});
document.querySelectorAll(".nav-item").forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.filter;render();}));
["searchInput","priorityFilter","sortSelect"].forEach(id=>$(id).addEventListener("input",render));
$("todayLabel").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"}).toUpperCase();
render();
