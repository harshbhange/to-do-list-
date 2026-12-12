const inputEl = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task");
const listContainer = document.getElementById("list-container");

addTaskButton.addEventListener("click", function (e) {
  const taskInput = inputEl.value.trim();
  if (!taskInput) {
    alert("Pleas Enter A Task");
    return;
  }
  const listItem = `<div class="list-item">
      <p class="item-text">${taskInput}</p>
      <div class="list-button-container">
          <button class="item-delete">
              delete
          </button>
          <button class="item-done" >
              done
          </button>
      </div>
  </div>`;

  listContainer.insertAdjacentHTML("beforeend", listItem);

  inputEl.value = "";
  return;
});

listContainer.addEventListener("click", function (e) {
  const deleteBtn = e.target.closest(".item-delete");
  if (deleteBtn) {
    deleteBtn.closest(".list-item")?.remove();
  }
});
listContainer.addEventListener("click", function (e) {
  const doneBtn = e.target.closest(".item-done");
  if (doneBtn) {
    const listItem = doneBtn.closest(".list-item");
    listItem?.classList.toggle("completed");
    return;
  }
});
