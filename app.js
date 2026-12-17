// Runs the site: picks the page from the address, then wires up
// search, the browser, tabs and practice questions.

var RR = window.RR || {};

(function () {
  var state = {
    browse: "year",       // "year" or "az"
    year: 2,
    groupId: null,        // which body system is open in the browser
    conditionId: null,
    tab: "resources",     // "resources", "guide" or "practice"
    quiz: null,
    filters: { type: "All", access: "All" }
  };

  var pageElement = document.getElementById("page");

  // ---------- Pages ----------

  // The part after "#" picks the page, e.g. #/condition/cardiovascular/hypertension
  function showPage() {
    var path = location.hash.replace(/^#\/?/, "");
    var parts = path.split("/");
    var pageName = "other";
    var html;

    if (path === "") {
      pageName = "home";
      html = RR.views.home(state);
    } else if (parts[0] === "condition") {
      var condition = RR.findCondition(parts.slice(1).join("/"));
      if (condition) {
        openCondition(condition);
        html = RR.views.condition(condition, state);
      } else {
        html = RR.views.notFound();
      }
    } else if (path === "clinical-resources") {
      pageName = "clinical";
      html = RR.views.clinical(state.filters);
    } else if (path === "about") {
      pageName = "about";
      html = RR.views.about();
    } else {
      html = RR.views.notFound();
    }

    document.body.dataset.page = pageName;
    pageElement.innerHTML = html;

    document.querySelectorAll(".site-nav a").forEach(function (link) {
      link.classList.toggle("is-current", link.dataset.nav === pageName);
    });

    var heading = pageElement.querySelector("h1");
    document.title = pageName === "home" || !heading ? RR.site.name : heading.textContent + " | " + RR.site.name;

    connectPage();
  }

  // Coming to a new condition resets the tab and the questions.
  // It also opens its body system in the browser, so "Back" lands in the right place.
  function openCondition(condition) {
    if (state.conditionId === condition.id) return;
    state.year = condition.system.year;
    state.groupId = condition.system.id;
    state.conditionId = condition.id;
    state.tab = "resources";
    state.quiz = condition.page ? newQuiz(condition.page.questions.length, false) : null;
  }

  // Redraw the same page without jumping to the top.
  function refresh() {
    var scroll = window.scrollY;
    showPage();
    window.scrollTo(0, scroll);
  }

  // ---------- Buttons on each page ----------

  function connectPage() {
    var bigSearch = pageElement.querySelector(".search--big");
    if (bigSearch) connectSearch(bigSearch);

    onClick("[data-year]", function (button) {
      state.browse = "year";
      state.year = Number(button.dataset.year);
      state.groupId = null;
    });

    onClick("[data-az]", function () {
      state.browse = "az";
    });

    onClick("[data-group]", function (button) {
      state.groupId = button.dataset.group;
    });

    onClick("[data-tab]", function (button) {
      state.tab = button.dataset.tab;
    });

    onClick("[data-filter]", function (button) {
      state.filters[button.dataset.filter] = button.dataset.value;
    });

    onClick("[data-pick]", function (button) {
      pickAnswer(Number(button.dataset.pick));
    });

    onClick("[data-quiz]", function (button) {
      if (button.dataset.quiz === "next") {
        state.quiz.step += 1;
        state.quiz.picked = null;
      } else {
        state.quiz = newQuiz(state.quiz.order.length, true);
      }
    });
  }

  // Runs the action, then redraws the page.
  function onClick(selector, action) {
    pageElement.querySelectorAll(selector).forEach(function (button) {
      button.addEventListener("click", function () {
        action(button);
        refresh();
      });
    });
  }

  // ---------- Practice questions ----------

  function newQuiz(count, shuffled) {
    var order = [];
    for (var i = 0; i < count; i++) order.push(i);
    if (shuffled) shuffle(order);
    return { order: order, step: 0, picked: null, right: 0 };
  }

  function pickAnswer(index) {
    var quiz = state.quiz;
    if (quiz.picked !== null) return;

    var page = RR.findCondition(state.conditionId).page;
    var question = page.questions[quiz.order[quiz.step]];

    quiz.picked = index;
    if (index === question.answer) quiz.right += 1;
  }

  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var swap = list[i];
      list[i] = list[j];
      list[j] = swap;
    }
  }

  // ---------- Search ----------

  var searchIndex = buildSearchIndex();

  function buildSearchIndex() {
    var items = [];

    RR.allPages().forEach(function (condition) {
      var extra = condition.page ? condition.page.searchWords.join(" ") : "";
      var where = "Year " + condition.system.year + " · " + condition.system.name;
      var parent = condition.parent ? condition.parent.name : "";

      items.push({
        title: condition.name,
        where: parent ? where + " · " + parent : where,
        link: condition.link,
        words: [condition.name, condition.system.name, parent, extra].join(" ").toLowerCase()
      });
    });

    RR.clinicalResources.forEach(function (resource) {
      items.push({
        title: resource.name,
        where: "Clinical resources",
        link: "#/clinical-resources",
        words: (resource.name + " " + resource.type + " " + resource.about).toLowerCase()
      });
    });

    return items;
  }

  function search(text) {
    var query = text.trim().toLowerCase();
    if (!query) return [];

    var words = query.split(/\s+/);
    var matches = searchIndex.filter(function (item) {
      return words.every(function (word) { return item.words.indexOf(word) !== -1; });
    });

    // Titles that start with what you typed come first.
    matches.sort(function (a, b) {
      var aFirst = a.title.toLowerCase().indexOf(query) === 0 ? 0 : 1;
      var bFirst = b.title.toLowerCase().indexOf(query) === 0 ? 0 : 1;
      return aFirst - bFirst;
    });

    return matches.slice(0, 8);
  }

  function connectSearch(container) {
    var input = container.querySelector("input");
    var results = container.querySelector(".search__results");
    var selected = 0;

    function draw() {
      if (!input.value.trim()) {
        results.hidden = true;
        return;
      }

      var matches = search(input.value);
      results.innerHTML = matches.length
        ? matches.map(function (item, index) {
            var cls = index === selected ? ' class="is-selected"' : "";
            return `<a href="${item.link}"${cls}>${RR.escape(item.title)}<small>${RR.escape(item.where)}</small></a>`;
          }).join("")
        : '<p class="search__empty">Nothing found.</p>';
      results.hidden = false;
    }

    function close() {
      input.value = "";
      results.hidden = true;
      input.blur();
    }

    input.addEventListener("input", function () {
      selected = 0;
      draw();
    });

    input.addEventListener("keydown", function (event) {
      var links = results.querySelectorAll("a");

      if (event.key === "ArrowDown") {
        selected = Math.min(selected + 1, links.length - 1);
        draw();
        event.preventDefault();
      } else if (event.key === "ArrowUp") {
        selected = Math.max(selected - 1, 0);
        draw();
        event.preventDefault();
      } else if (event.key === "Enter" && links[selected]) {
        location.hash = links[selected].getAttribute("href");
        close();
      } else if (event.key === "Escape") {
        close();
      }
    });

    results.addEventListener("click", close);

    document.addEventListener("click", function (event) {
      if (!container.contains(event.target)) results.hidden = true;
    });
  }

  // Press "/" to jump to search.
  document.addEventListener("keydown", function (event) {
    var typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
    if (event.key !== "/" || typing) return;

    event.preventDefault();
    var input = document.querySelector(".search--big input") || document.querySelector(".search--header input");
    input.focus();
  });

  // ---------- Start ----------

  connectSearch(document.querySelector(".search--header"));

  window.addEventListener("hashchange", function () {
    showPage();
    window.scrollTo(0, 0);
  });

  showPage();
})();
