const formSection = document.getElementById("formSection")
const addBtn = document.getElementById("addBtn");
const root = document.getElementById("root");
const form = document.getElementById("formData");
class Todo {
  constructor(activity, time, priority = true, status = false) {
    this.activity = activity;
    this.time = time;
    this.priority = priority;
    this.status = status;
  };
};

const activityList = [];


function createCard(data) {
  console.log(data)
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
        <div class="activity">
          <h2></h2>
          <h2></h2>
          <p></p>
          <p></p>
          <div class="action-btn">
            <button class="deleteBtn" name-act="${data.activity}">
              <i class="fa-solid fa-trash-can">
            </i></button>
            <button class="statusBtn" name-act="${data.activity}">
              ${data.status ? '<i class="fa-regular fa-circle-check"></i>' : '<i class="fa-regular fa-circle-xmark"></i>'}
            </button>
            <button class="priorityBtn" name-act="${data.activity}">
              ${data.priority ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>'}
            </button>
          </div>
        </div>
      `;

  const [activityName, timeActivity, priority, status] = card.querySelectorAll(".activity > *");
  console.log(data)
  activityName.textContent = `Nama Aktivitas : ${data.activity}`;
  timeActivity.textContent = `Waktu Aktivitas : ${data.time}`;
  priority.textContent = `${data.priority ? "Aktivitas Prioritas" : "Bukan Aktivitas Prioritas"}`;
  status.textContent = `${data.status ? "Sudah Di Lakukan" : "Belum Di Lakukan"}`;
  return card;

}

function updateStatus(name) {
  const item = activityList.find((x) => x.activity === name);
  if (!name) return;
  item.status = !item.status;
  renderList();
}

function updatePriority(name) {
  const item = activityList.find((x) => x.activity === name);
  if (!name) return;
  item.priority = !item.priority
  renderList();
}

function deleteActivity(name) {
  const index = activityList.findIndex((x) => x.name === name)
  activityList.splice(index, 1)
  renderList()
}

addBtn.addEventListener("click", () => {
  formSection.classList.toggle("active");
})

root.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".deleteBtn");
  const statusBtn = e.target.closest(".statusBtn");
  const priorityBtn = e.target.closest(".priorityBtn");
  if (deleteBtn) {
    deleteActivity(deleteBtn.getAttribute("name-act"))
  } else if (statusBtn) {
    updateStatus(statusBtn.getAttribute("name-act"))
  } else if (priorityBtn) {
    updatePriority(priorityBtn.getAttribute("name-act"))
  }

})

function renderList() {
  root.replaceChildren(...activityList.map(createCard))
}

function formatingDate(value) {
  const x = new Date(value);
  const addPad = (n) => String(n).padStart(2, "0");
  const date = `${addPad(x.getDate())}-${addPad(x.getMonth() + 1)}-${x.getFullYear()}`
  const time = `${addPad(x.getHours())}:${addPad(x.getMinutes())}:${addPad(x.getSeconds())}`
  const dateTime = date + " " + time;
  return dateTime;
}

function addActivity(activity, time) {
  if (!activity || !time) {
    return;
  };
  const dateTime = formatingDate(time)
  const newActivity = new Todo(activity, dateTime);
  activityList.push(newActivity);
  renderList();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const activityName = data.get("activity")
  const timeActivity = data.get("time")
  if (!activityName || !timeActivity) {
    return;
  }
  addActivity(activityName, timeActivity)
})

renderList();