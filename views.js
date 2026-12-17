// Each function returns the HTML for one page. Clicks are handled in app.js.

var RR = window.RR || {};

(function () {
  var e = RR.escape;
  var views = {};

  // ---------- Home ----------

  views.home = function (state) {
    var tabs = [1, 2, 3].map(function (year) {
      var on = state.browse === "year" && state.year === year;
      return `<button type="button" data-year="${year}" aria-pressed="${on}">Year ${year}</button>`;
    }).join("");
    tabs += `<button type="button" data-az aria-pressed="${state.browse === "az"}">A–Z</button>`;

    return `
      <div class="page">
        <div class="home-top">
          <h1>Rapid Resources</h1>
          <p>Resources for every condition in the PharmD program.</p>
          <div class="search search--big">
            <input type="search" placeholder="Search" aria-label="Search" autocomplete="off">
            <div class="search__results" hidden></div>
          </div>
        </div>

        <div class="browse-bar">
          <div class="segmented" role="group" aria-label="Browse">${tabs}</div>
        </div>

        ${state.browse === "az" ? alphabetical() : browser(state)}

        <p class="legend"><span class="dot"></span>Updated</p>
      </div>
    `;
  };

  // Body systems on the left, that system's conditions on the right.
  function browser(state) {
    var systems = RR.catalogue.systems.filter(function (system) {
      return system.year === state.year;
    });
    var current = systems.find(function (system) { return system.id === state.groupId; }) || systems[0];

    var left = systems.map(function (system, index) {
      var previous = systems[index - 1];
      var heading = system.semester && (!previous || previous.semester !== system.semester)
        ? `<p class="browser__heading">Semester ${system.semester}</p>`
        : "";
      return heading + `
        <button type="button" class="group-button" data-group="${system.id}" aria-pressed="${system === current}">
          <span class="group-button__number">${system.number}</span>
          <span class="group-button__name">${e(system.name)}</span>
          <span class="group-button__count">${system.pageCount}</span>
        </button>
      `;
    }).join("");

    var columns = splitInTwo(byName(current.conditions)).map(function (column) {
      return `<div class="browser__column">${column.map(itemLink).join("")}</div>`;
    }).join("");

    return `
      <div class="browser">
        <div class="browser__groups">${left}</div>
        <div class="browser__items">${columns}</div>
      </div>
    `;
  }

  // Splits conditions into two columns of about the same height,
  // keeping a condition and its sub-topics together.
  function splitInTwo(conditions) {
    var total = 0;
    conditions.forEach(function (condition) { total += 1 + condition.topics.length; });

    var first = [];
    var second = [];
    var count = 0;
    conditions.forEach(function (condition) {
      if (count < total / 2) {
        first.push(condition);
        count += 1 + condition.topics.length;
      } else {
        second.push(condition);
      }
    });
    return [first, second];
  }

  function byName(list) {
    return list.slice().sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
  }

  // One row in the browser. A group (a condition with sub-topics) is a label,
  // not a link, because it has no page of its own. Its sub-topics are the links.
  function itemLink(condition) {
    if (!condition.isGroup) {
      return `<a class="item-link" href="${condition.link}">${e(condition.name)}${updatedDot(condition)}</a>`;
    }

    var topics = byName(condition.topics).map(function (topic) {
      return `<a class="item-link item-link--topic" href="${topic.link}">${e(topic.name)}${updatedDot(topic)}</a>`;
    }).join("");

    return `<p class="item-label">${e(condition.name)}</p>${topics}`;
  }

  function updatedDot(condition) {
    return condition.page ? '<span class="dot" title="Updated"></span>' : "";
  }

  // Every condition and sub-topic, A to Z, grouped by first letter.
  function alphabetical() {
    var groups = [];
    byName(RR.allPages()).forEach(function (condition) {
      var letter = condition.name.charAt(0).toUpperCase();
      var last = groups[groups.length - 1];
      if (!last || last.letter !== letter) {
        last = { letter: letter, conditions: [] };
        groups.push(last);
      }
      last.conditions.push(condition);
    });

    return `
      <div class="az">
        ${groups.map(function (group) {
          return `
            <div class="az__group">
              <p class="browser__heading">${group.letter}</p>
              ${group.conditions.map(function (condition) {
                var where = condition.parent ? condition.parent.name : condition.system.name;
                return `<a class="item-link" href="${condition.link}">${e(condition.name)}${updatedDot(condition)}<span class="az__where">${e(where)}</span></a>`;
              }).join("")}
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // ---------- Condition ----------

  views.condition = function (condition, state) {
    var page = condition.page;
    var system = condition.system;

    // "Back" returns to the browser: to A–Z if that's where you came from,
    // otherwise to this condition's body system (app.js opens it).
    var meta = ["Year " + system.year, system.name];
    if (condition.parent) meta.push(condition.parent.name);
    if (page) meta = meta.concat(page.courses);

    var summary = "";
    if (page) {
      summary = page.summary;
    } else if (condition.parent && condition.parent.about) {
      summary = condition.parent.about;
    }

    var body;
    if (condition.isGroup) {
      body = groupList(condition);
    } else if (!page) {
      body = `<p class="empty">Not moved yet. <a href="${condition.oldAddress}" target="_blank" rel="noopener">Open on the current site ↗</a></p>`;
    } else if (state.tab === "guide") {
      body = guideViewer(condition);
    } else if (state.tab === "practice") {
      body = practice(page, state.quiz);
    } else {
      body = resourceCells(page.resources);
    }

    var tabs = page ? `
      <div class="tab-bar">
        <div class="segmented" role="group" aria-label="Sections">
          ${tabButton("resources", "Resources", state.tab)}
          ${tabButton("guide", "Student guide", state.tab)}
          ${tabButton("practice", "Practice", state.tab)}
        </div>
      </div>
    ` : "";

    return `
      <div class="page">
        <div class="condition-head">
          <a class="back" href="#/">‹ ${state.browse === "az" ? "A–Z" : e(system.name)}</a>
          <h1>${e(condition.name)}</h1>
          <div class="meta">${meta.map(function (item) { return `<span>${e(item)}</span>`; }).join("")}</div>
          ${summary ? `<p class="summary">${e(summary)}</p>` : ""}
        </div>
        ${tabs}
        ${body}
        ${relatedLine(condition)}
      </div>
    `;
  };

  // Only reached from an old link to a group. Lists its sub-topics.
  function groupList(condition) {
    return `<ul class="rows">${byName(condition.topics).map(function (topic) {
      return `<li><a class="row row--simple" href="${topic.link}"><span class="row__name">${e(topic.name)}</span></a></li>`;
    }).join("")}</ul>`;
  }

  function tabButton(id, label, current) {
    return `<button type="button" data-tab="${id}" aria-pressed="${id === current}">${label}</button>`;
  }

  function resourceCells(resources) {
    return `<ul class="rows">${resources.map(function (resource) {
      return `
        <li>
          <a class="row" href="${e(resource.link)}" target="_blank" rel="noopener" title="${e(resource.note)}">
            <span class="row__name">${e(resource.name)}</span>
            <span class="row__about">${e(resource.about)}</span>
            <span class="row__tag">${e(resource.type)}</span>
          </a>
        </li>
      `;
    }).join("")}</ul>`;
  }

  function guideViewer(condition) {
    var guide = condition.page.guide;

    if (!guide.file) {
      return `
        <div class="viewer">
          <div class="viewer__bar"><div>${e(condition.name)} student guide<small>PDF</small></div></div>
          <div class="viewer__empty">
            <p>The PDF will show here once it's uploaded.<br>
            <a class="notice" href="${condition.oldAddress}" target="_blank" rel="noopener">Open it on the current site ↗</a></p>
          </div>
        </div>
      `;
    }

    var updated = guide.updated ? "Updated " + e(guide.updated) : "PDF";
    return `
      <div class="viewer">
        <div class="viewer__bar">
          <div>${e(condition.name)} student guide<small>${updated}</small></div>
          <div class="viewer__actions">
            <a class="button" href="${e(guide.file)}" target="_blank" rel="noopener">Open ↗</a>
            <a class="button button--primary" href="${e(guide.file)}" download>Download</a>
          </div>
        </div>
        <iframe src="${e(guide.file)}" title="${e(condition.name)} student guide"></iframe>
      </div>
    `;
  }

  // One question at a time. quiz = { order, step, picked, right }
  function practice(page, quiz) {
    var total = quiz.order.length;

    if (quiz.step >= total) {
      return `
        <div class="quiz">
          <p class="quiz__top"><span>Done</span></p>
          <p class="quiz__question">${quiz.right} of ${total} right.</p>
          <div class="quiz__bottom">
            <span></span>
            <button type="button" class="button button--primary" data-quiz="shuffle">Again</button>
          </div>
        </div>
      `;
    }

    var item = page.questions[quiz.order[quiz.step]];
    var answered = quiz.picked !== null;

    var choices = item.choices.map(function (choice, index) {
      var state = "";
      if (answered && index === item.answer) state = " is-correct";
      if (answered && index === quiz.picked && index !== item.answer) state = " is-wrong";
      return `
        <button type="button" class="choice${state}" data-pick="${index}" ${answered ? "disabled" : ""}>
          <span class="choice__key">${"ABCD".charAt(index)}</span>
          <span class="choice__text">${e(choice)}</span>
        </button>
      `;
    }).join("");

    return `
      <div class="quiz">
        <p class="quiz__top"><span>${quiz.step + 1} of ${total}</span><span>${quiz.right} right</span></p>
        <p class="quiz__question">${e(item.question)}</p>
        ${choices}
        ${answered ? `<p class="quiz__why">${e(item.why)}</p>` : ""}
        <div class="quiz__bottom">
          <button type="button" class="button" data-quiz="shuffle">Shuffle</button>
          <button type="button" class="button button--primary" data-quiz="next" ${answered ? "" : "disabled"}>Next</button>
        </div>
        ${page.sampleQuestions ? '<p class="quiz__note">Sample questions for the prototype.</p>' : ""}
      </div>
    `;
  }

  function relatedLine(condition) {
    if (!condition.page) return "";

    var related = condition.page.related.map(RR.findCondition).filter(Boolean);
    if (!related.length) return "";

    return `<p class="related">Related: ${related.map(function (other) {
      return `<a href="${other.link}">${e(other.name)}</a>`;
    }).join("")}</p>`;
  }

  // ---------- Clinical resources ----------

  views.clinical = function (filters) {
    var list = RR.clinicalResources.filter(function (resource) {
      return Object.keys(filters).every(function (key) {
        return filters[key] === "All" || resource[key] === filters[key];
      });
    });

    var rows = list.map(function (resource) {
      var about = resource.about || "Description needed";
      return `
        <li>
          <div class="row${resource.about ? "" : " row--todo"}" title="${e(resource.note)}">
            <span class="row__name">${e(resource.name)}</span>
            <span class="row__about">${e(about)}</span>
            <span class="row__tag">${e(resource.access)}</span>
          </div>
        </li>
      `;
    }).join("");

    return `
      <div class="page">
        <div class="page-head">
          <h1>Clinical resources</h1>
          <p>What each one is for. Hover for tips.</p>
        </div>
        <div class="filters">
          ${chips("Type", "type", filters.type)}
          ${chips("Access", "access", filters.access)}
        </div>
        ${list.length ? `<ul class="rows">${rows}</ul>` : '<p class="empty">Nothing matches.</p>'}
      </div>
    `;
  };

  function chips(label, key, current) {
    var options = ["All"];
    RR.clinicalResources.forEach(function (resource) {
      if (options.indexOf(resource[key]) === -1) options.push(resource[key]);
    });

    return `
      <div class="chips">
        <span class="tag">${label}</span>
        ${options.map(function (option) {
          return `<button type="button" class="chip" data-filter="${key}" data-value="${e(option)}" aria-pressed="${option === current}">${e(option)}</button>`;
        }).join("")}
      </div>
    `;
  }

  // ---------- About ----------

  views.about = function () {
    return `
      <div class="page">
        <div class="page-head">
          <h1>About</h1>
          <p>Resources for every condition in one place. Made by UBC pharmacy students.</p>
        </div>

        <div class="about">
          ${peopleBlock("Team", RR.site.team)}
          ${peopleBlock("Former team", RR.site.formerTeam)}
          <div class="about__block">
            <span class="tag">Good to know</span>
            <p>This supplements lectures. Where a source and the lecture notes disagree, go with the lecture notes.</p>
          </div>
          <div class="about__block">
            <span class="tag">Licence</span>
            <p>Free to share and adapt with credit, under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>
          </div>
          <div class="about__block">
            <span class="tag">Something wrong?</span>
            <p><a href="${RR.site.contactUrl}" target="_blank" rel="noopener">Let us know ↗</a></p>
          </div>
        </div>
      </div>
    `;
  };

  function peopleBlock(title, people) {
    return `
      <div class="about__block">
        <span class="tag">${title}</span>
        <ul class="people">
          ${people.map(function (person) {
            return `<li><span>${e(person.name)}</span><span>${e(person.role)}</span></li>`;
          }).join("")}
        </ul>
      </div>
    `;
  }

  views.notFound = function () {
    return `<div class="page"><h1>Not found</h1><p class="notice"><a href="#/">Back home</a></p></div>`;
  };

  RR.views = views;
})();
