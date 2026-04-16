let task = {
  title: "Build the User Dashboard",
  description:
    "Current Task is to build the user dashboard for the HNG Task Management System before the due date. This includes designing the UI, implementing the frontend logic, and integrating with the backend APIs to fetch and display user data effectively.",
  priority: "High",
  status: "In Progress",
  dueDate: new Date(2026, 4, 29, 15, 30),
  tags: ["Frontend", "Backend", "Mobile"],
  completed: false,
};

let backupTask = { ...task };

const card = document.querySelector('[data-testid="test-todo-card"]');
const titleEl = document.querySelector('[data-testid="test-todo-title"]');
const descEl = document.querySelector('[data-testid="test-todo-description"]');
const priorityEl = document.querySelector('[data-testid="test-todo-priority"]');
const statusEl = document.querySelector('[data-testid="test-todo-status"]');
const dueDateEl = document.querySelector('[data-testid="test-todo-due-date"]');
const timeRemainingEl = document.querySelector(
  '[data-testid="test-todo-time-remaining"]',
);
const overdueIndicator = document.querySelector(
  '[data-testid="test-todo-overdue-indicator"]',
);
const checkbox = document.querySelector(
  '[data-testid="test-todo-complete-toggle"]',
);
const tagsList = document.querySelector('[data-testid="test-todo-tags"]');
const editBtn = document.querySelector('[data-testid="test-todo-edit-button"]');
const deleteBtn = document.querySelector(
  '[data-testid="test-todo-delete-button"]',
);
const expandToggle = document.querySelector(
  '[data-testid="test-todo-expand-toggle"]',
);
const statusControl = document.querySelector(
  '[data-testid="test-todo-status-control"]',
);
const collapsibleSection = document.querySelector(
  '[data-testid="test-todo-collapsible-section"]',
);
const priorityDot = document.querySelector(
  '[data-testid="test-todo-priority-indicator"]',
);

const editForm = document.getElementById("editForm");
const editTitle = document.querySelector(
  '[data-testid="test-todo-edit-title-input"]',
);
const editDesc = document.querySelector(
  '[data-testid="test-todo-edit-description-input"]',
);
const editPriority = document.querySelector(
  '[data-testid="test-todo-edit-priority-select"]',
);
const editDueDate = document.querySelector(
  '[data-testid="test-todo-edit-due-date-input"]',
);
const saveBtn = document.querySelector('[data-testid="test-todo-save-button"]');
const cancelBtn = document.querySelector(
  '[data-testid="test-todo-cancel-button"]',
);

function formatDueDate(date) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

function getTimeRemainingText() {
  if (task.completed) return "Completed";

  const now = new Date();
  const diffMs = task.dueDate - now;
  const isOverdue = diffMs < 0;
  const absDiff = Math.abs(diffMs);

  const minutes = Math.floor(absDiff / (1000 * 60));
  const hours = Math.floor(absDiff / (1000 * 60 * 60));
  const days = Math.floor(absDiff / (1000 * 60 * 60 * 24));

  if (isOverdue) {
    if (minutes < 60)
      return `Overdue by ${minutes} minute${minutes !== 1 ? "s" : ""}`;
    if (hours < 24) return `Overdue by ${hours} hour${hours !== 1 ? "s" : ""}`;
    return `Overdue by ${days} day${days !== 1 ? "s" : ""}`;
  } else {
    if (minutes < 60)
      return `Due in ${minutes} minute${minutes !== 1 ? "s" : ""}`;
    if (hours < 24) return `Due in ${hours} hour${hours !== 1 ? "s" : ""}`;
    if (days === 0) return "Due today";
    if (days === 1) return "Due tomorrow";
    return `Due in ${days} days`;
  }
}

function updatePriorityDot() {
  if (task.priority === "High") {
    priorityDot.style.backgroundColor = "#dc2626";
  } else if (task.priority === "Medium") {
    priorityDot.style.backgroundColor = "#f97316";
  } else {
    priorityDot.style.backgroundColor = "#10b981";
  }
}

function updateOverdueIndicator() {
  const isOverdue = !task.completed && task.dueDate < new Date();
  overdueIndicator.style.display = isOverdue ? "inline-block" : "none";

  if (isOverdue) {
    timeRemainingEl.classList.add("overdue");
  } else {
    timeRemainingEl.classList.remove("overdue");
  }
}

function updateStatusStyling() {
  card.classList.remove("card-done", "card-in-progress");

  if (task.status === "Done") {
    card.classList.add("card-done");
  } else if (task.status === "In Progress") {
    card.classList.add("card-in-progress");
  }
}

function updateTags() {
  tagsList.innerHTML = "";
  task.tags.forEach((tag) => {
    const li = document.createElement("li");
    const tagId = tag.toLowerCase().replace(/\s+/g, "-");
    li.setAttribute("data-testid", `test-todo-tag-${tagId}`);
    li.textContent = tag;
    tagsList.appendChild(li);
  });
}

function handleExpandCollapse() {
  if (task.description.length > 100) {
    expandToggle.style.display = "block";
  } else {
    expandToggle.style.display = "none";
    collapsibleSection?.classList.add("expanded");
  }
}

function updateCard() {
  titleEl.textContent = task.title;
  descEl.textContent = task.description;
  priorityEl.textContent = `${task.priority} Priority`;
  statusEl.textContent = task.status;
  dueDateEl.textContent = `Due ${formatDueDate(task.dueDate)}`;
  timeRemainingEl.textContent = getTimeRemainingText();

  updatePriorityDot();
  updateOverdueIndicator();
  updateStatusStyling();
  updateTags();
  handleExpandCollapse();

  checkbox.checked = task.completed;

  if (statusControl) statusControl.value = task.status;
}

let isExpanded = false;

expandToggle.addEventListener("click", () => {
  isExpanded = !isExpanded;

  if (isExpanded) {
    collapsibleSection.classList.remove("collapsed");
    collapsibleSection.classList.add("expanded");
    expandToggle.textContent = "Collapse ▲";
  } else {
    collapsibleSection.classList.remove("expanded");
    collapsibleSection.classList.add("collapsed");
    expandToggle.textContent = "Expand ▼";
  }
});

checkbox.addEventListener("change", () => {
  task.completed = checkbox.checked;
  task.status = task.completed ? "Done" : "Pending";
  statusControl.value = task.status;
  updateCard();
});

statusControl.addEventListener("change", () => {
  task.status = statusControl.value;
  task.completed = task.status === "Done";
  checkbox.checked = task.completed;
  updateCard();
});

function openEditMode() {
  backupTask = JSON.parse(JSON.stringify(task));

  editTitle.value = task.title;
  editDesc.value = task.description;
  editPriority.value = task.priority;

  const year = task.dueDate.getFullYear();
  const month = String(task.dueDate.getMonth() + 1).padStart(2, "0");
  const day = String(task.dueDate.getDate()).padStart(2, "0");
  const hours = String(task.dueDate.getHours()).padStart(2, "0");
  const minutes = String(task.dueDate.getMinutes()).padStart(2, "0");
  editDueDate.value = `${year}-${month}-${day}T${hours}:${minutes}`;

  editForm.style.display = "block";
  editTitle.focus();
}

function closeEditMode() {
  editForm.style.display = "none";
  editBtn.focus();
}

function saveEdit() {
  if (editTitle.value.trim()) task.title = editTitle.value.trim();
  if (editDesc.value.trim()) task.description = editDesc.value.trim();
  task.priority = editPriority.value;

  const newDate = new Date(editDueDate.value);
  if (!isNaN(newDate.getTime())) task.dueDate = newDate;

  if (task.completed && task.status !== "Done") {
    task.completed = false;
    task.status = "Pending";
  }

  updateCard();
  closeEditMode();
}

function cancelEdit() {
  task = JSON.parse(JSON.stringify(backupTask));
  updateCard();
  closeEditMode();
}

editBtn.addEventListener("click", openEditMode);
saveBtn.addEventListener("click", saveEdit);
cancelBtn.addEventListener("click", cancelEdit);

deleteBtn.addEventListener("click", () => {
  if (confirm("Delete this task? This will reset to default.")) {
    task = {
      title: "Build the User Dashboard",
      description:
        "Current Task is to build the user dashboard for the HNG Task Management System before the due date. This includes designing the UI, implementing the frontend logic, and integrating with the backend APIs to fetch and display user data effectively.",
      priority: "High",
      status: "In Progress",
      dueDate: new Date(2026, 4, 29, 15, 30),
      tags: ["Frontend", "Backend", "Mobile"],
      completed: false,
    };
    updateCard();
  }
});

setInterval(updateCard, 30000);

updateCard();
