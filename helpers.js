// Small helpers used across the site, and the catalogue of every page.

var RR = window.RR || {};

// "Parkinson's Disease" -> "parkinsons-disease"
RR.slugify = function (text) {
  return text
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

// Makes text safe to put inside HTML.
RR.escape = function (text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};

// Turns RR.systems into something easier to work with.
//
// Every system gets an id and a number (2.1, 2.2...).
// Every condition gets an id, a link and its address on the old site.
//
// A condition with sub-topics (like Inflammatory Bowel Disease) is a "group":
// it has no page of its own. It shows as a label, and its sub-topics are the pages.
RR.buildCatalogue = function () {
  var systems = [];
  var conditions = {};
  var countByYear = {};

  RR.systems.forEach(function (source) {
    countByYear[source.year] = (countByYear[source.year] || 0) + 1;

    var system = {
      id: RR.slugify(source.name),
      name: source.name,
      year: source.year,
      semester: source.semester || null,
      number: source.year + "." + countByYear[source.year],
      conditions: [],
      pageCount: 0
    };

    source.conditions.forEach(function (entry) {
      if (typeof entry === "string") {
        entry = { name: entry };
      }

      var oldAddress = RR.site.oldSite + "/body-systems/year-" + source.year + "/" + source.old + "/" + (entry.old || RR.slugify(entry.name));
      var condition = makeCondition(entry.name, system, oldAddress, null);
      condition.about = entry.about || "";

      // Sub-topics live one level down on the old site: .../parent/sub-topic
      // A sub-topic can also be { name, old } when the old site used a different address.
      (entry.topics || []).forEach(function (topic) {
        if (typeof topic === "string") {
          topic = { name: topic };
        }
        var topicAddress = oldAddress + "/" + (topic.old || RR.slugify(topic.name));
        condition.topics.push(makeCondition(topic.name, system, topicAddress, condition));
      });

      condition.isGroup = condition.topics.length > 0;
      system.pageCount += condition.isGroup ? condition.topics.length : 1;
      system.conditions.push(condition);
    });

    systems.push(system);
  });

  function makeCondition(name, system, oldAddress, parent) {
    var id = system.id + "/" + RR.slugify(name);
    var condition = {
      id: id,
      name: name,
      system: system,
      parent: parent,
      topics: [],
      isGroup: false,
      link: "#/condition/" + id,
      oldAddress: oldAddress,
      page: RR.pages[id] || null
    };
    conditions[id] = condition;
    return condition;
  }

  // Catch typos: a page in content-pages.js that doesn't match any condition.
  Object.keys(RR.pages).forEach(function (id) {
    if (!conditions[id]) {
      console.warn("content-pages.js: no condition with the id \"" + id + "\". Check the spelling.");
    }
  });

  return { systems: systems, conditions: conditions };
};

RR.catalogue = RR.buildCatalogue();

RR.findCondition = function (id) {
  return RR.catalogue.conditions[id] || null;
};

// Every condition that has its own page (groups are left out).
RR.allPages = function () {
  return Object.keys(RR.catalogue.conditions)
    .map(function (id) { return RR.catalogue.conditions[id]; })
    .filter(function (condition) { return !condition.isGroup; });
};
