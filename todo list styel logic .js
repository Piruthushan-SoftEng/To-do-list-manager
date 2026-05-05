// Input & List Elements
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const categorySelect = document.getElementById("category");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add Task
function addTask() {
  const text = taskInput.value.trim();
  const category = categorySelect.value;

  if (text !== "") {
    // Emoji mapping
    const emojiMap = {
      "Student": "🎓",
      "Gym": "💪",
      "Homemakers": "🏠",
      "Fitness": "🏃"
    };

    // Add task with emoji
    tasks.push({ 
      text, 
      category, 
      emoji: emojiMap[category] || "", 
      completed: false 
    });

    saveTasks();
    renderTasks();
    taskInput.value = "";
  }
} // ✅ closing bracket added here

// Save Tasks
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render Tasks
function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    if (filter === "pending" && task.completed) return;
    if (filter === "completed" && !task.completed) return;

    const li = document.createElement("li");
    li.textContent = `${task.emoji} ${task.text} (${task.category})`;

    // Toggle button
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = task.completed ? "Undo" : "Done";
    toggleBtn.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks(filter);
      checkAllCompleted(); // ✅ trigger congrats check
    };

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks(filter);
    };

    li.appendChild(toggleBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Clear All Tasks
function clearAll() {
  tasks = [];
  saveTasks();
  renderTasks();
}

// Confetti Canvas
const confettiCanvas = document.createElement("canvas");
confettiCanvas.id = "confettiCanvas";
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;
document.body.appendChild(confettiCanvas);

// Check All Completed
function checkAllCompleted() {
  if (tasks.length > 0 && tasks.every(t => t.completed)) {
    showCongrats();
    blastConfetti();
  }
}

// Congrats Popup
function showCongrats() {
  const popup = document.getElementById("congratsPopup");
  popup.style.display = "block";
  setTimeout(() => {
    popup.style.display = "none";
  }, 3000); // ✅ hide after 3s
}

// Confetti Blast (stop after 3s)
function blastConfetti() {
  const ctx = confettiCanvas.getContext("2d");
  const pieces = [];
  for (let i = 0; i < 150; i++) {
    pieces.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 6 + 4,
      d: Math.random() * 10 + 5,
      color: `hsl(${Math.random()*360},100%,50%)`
    });
  }

  let animationId;

  function draw() {
    ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
    pieces.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = p.color;
      ctx.fill();
      p.y += p.d;
      if (p.y > window.innerHeight) p.y = -10;
    });
    animationId = requestAnimationFrame(draw);
  }

  draw();

  // ✅ Stop animation after 3s
  setTimeout(() => {
    cancelAnimationFrame(animationId);
    ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
  }, 3000);
}

// Initial Render
renderTasks();

