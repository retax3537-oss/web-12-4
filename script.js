const modules = [
  {
    title: "시맨틱 구조 & 접근성",
    category: "html-css",
    summary: "header, nav, main, section, footer와 label·alt·heading 위계를 정리했습니다.",
  },
  {
    title: "CSS 변수 & 반응형 그리드",
    category: "html-css",
    summary: ":root 변수와 Flexbox, 모바일 우선 Grid로 화면 크기에 맞춰 배치했습니다.",
  },
  {
    title: "상태 기반 render() & 체크리스트",
    category: "js",
    summary: "상태 변경 후 render() 한 곳에서 필터 카드와 할 일 목록·남은 개수를 갱신합니다.",
  },
];

const state = {
  filter: "all",
  todos: [
    { id: 1, text: "6단계 작성 및 자동 점검 통과하기", done: false },
    { id: 2, text: "GitHub Pages 배포 URL 확인하기", done: false },
  ],
};

const filterButtons = document.querySelectorAll(".filter-btn");
const cardGrid = document.querySelector("#card-grid");
const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const remainingCount = document.querySelector("#remaining-count");

function render() {
  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === state.filter);
  });

  const visibleModules =
    state.filter === "all"
      ? modules
      : modules.filter((item) => item.category === state.filter);

  cardGrid.innerHTML = "";
  visibleModules.forEach((mod) => {
    const article = document.createElement("article");
    article.className = "card";

    const h3 = document.createElement("h3");
    h3.textContent = mod.title;

    const p = document.createElement("p");
    p.textContent = mod.summary;

    article.append(h3, p);
    cardGrid.appendChild(article);
  });

  todoList.innerHTML = "";
  state.todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = todo.done ? "todo-item done" : "todo-item";

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = todo.text;
    span.addEventListener("click", () => {
      todo.done = !todo.done;
      render();
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.textContent = "삭제";
    delBtn.addEventListener("click", () => {
      state.todos = state.todos.filter((t) => t.id !== todo.id);
      render();
    });

    li.append(span, delBtn);
    todoList.appendChild(li);
  });

  const left = state.todos.filter((t) => !t.done).length;
  remainingCount.textContent = left;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.filter = btn.dataset.filter;
    render();
  });
});

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = todoInput.value.trim();
  if (!value) {
    todoInput.value = "";
    todoInput.focus();
    return;
  }
  state.todos.push({
    id: Date.now(),
    text: value,
    done: false,
  });
  todoInput.value = "";
  todoInput.focus();
  render();
});

render();
