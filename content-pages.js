// Content for condition pages moved to the new layout.
//
// The key is the page id: "system/condition", lowercase with dashes.
// A condition with no entry here gets an empty page that links to the old site.
// To add one, copy an entry below and fill it in.
//
// Keep it short. "about" is one line. "note" shows when you hover.

var RR = window.RR || {};

RR.pages = {

  "cardiovascular/hypertension": {
    summary: "A modifiable risk factor for stroke, myocardial infarction, heart failure, kidney disease and dementia.",
    courses: ["PHRM 211"],
    searchWords: ["blood pressure", "antihypertensive", "framingham", "ramipril", "amlodipine", "hydrochlorothiazide"],

    // TODO: swap in the exact links from the old site.
    resources: [
      {
        name: "Hypertension Canada",
        type: "Guideline",
        about: "Targets, diagnosis and treatment",
        note: "Long. Start with the summary tables.",
        link: "https://hypertension.ca/"
      },
      {
        name: "BC Guidelines",
        type: "Guideline",
        about: "Hypertension in adults",
        note: "Not for secondary, emergency or pregnancy-related hypertension.",
        link: "https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines"
      },
      {
        name: "Framingham calculator",
        type: "Calculator",
        about: "10-year cardiovascular risk",
        note: "Only for patients without known cardiovascular disease.",
        link: "https://www.mdcalc.com/"
      },
      {
        name: "Framingham table",
        type: "PDF",
        about: "The paper version, with points",
        note: "From the Canadian Cardiovascular Society.",
        link: "https://ccs.ca/"
      },
      {
        name: "MyHealthCheckup",
        type: "Calculator",
        about: "Cardiometabolic age, for counselling",
        note: "From McGill. Better for talking with patients than for treatment decisions.",
        link: "https://sites.google.com/view/rxpidresources/body-systems/year-2/cardiovascular-cv/hypertension"
      }
    ],

    guide: {
      file: "",      // link to the PDF. Leave empty until it's uploaded.
      updated: ""
    },

    // Sample questions for the prototype. Replace with the reviewed ones.
    sampleQuestions: true,
    questions: [
      {
        question: "Blood pressure target for an adult with diabetes?",
        choices: ["Under 140/90", "Under 130/80", "Under 120/80", "Under 150/90"],
        answer: 1,
        why: "Hypertension Canada recommends under 130/80 mmHg with diabetes."
      },
      {
        question: "Which can untreated hypertension cause?",
        choices: ["Stroke", "Heart failure", "Chronic kidney disease", "All of these"],
        answer: 3,
        why: "It damages the brain, heart and kidneys."
      },
      {
        question: "Main benefit of a single-pill combination?",
        choices: ["No monitoring needed", "Fewer pills, better adherence", "No side effects", "Works only in older adults"],
        answer: 1,
        why: "Fewer pills a day makes it easier to take them as prescribed."
      }
    ],

    related: [
      "cardiovascular/dyslipidemia",
      "endocrinology/diabetes",
      "nephrology/chronic-kidney-disease",
      "cardiovascular/heart-failure"
    ]
  },

  "respiratory/asthma": {
    summary: "Airway inflammation with symptoms that come and go.",
    courses: [],
    searchWords: ["inhaler", "inhaled corticosteroid", "formoterol", "salbutamol", "budesonide", "gina"],

    resources: [
      {
        name: "GINA report",
        type: "Guideline",
        about: "Treatment steps and asthma control",
        note: "International and long. Use the summary figures.",
        link: "https://ginasthma.org/"
      },
      {
        name: "Canadian Thoracic Society",
        type: "Guideline",
        about: "Canadian asthma guidelines",
        note: "A library of documents. Pick the asthma ones.",
        link: "https://cts-sct.ca/"
      }
    ],

    guide: {
      file: "",
      updated: ""
    },

    sampleQuestions: true,
    questions: [
      {
        question: "Which two features define asthma?",
        choices: [
          "Variable symptoms and variable airflow limitation",
          "Fixed obstruction and chronic sputum",
          "Fever and productive cough",
          "Night wheeze with normal lung function"
        ],
        answer: 0,
        why: "Symptoms and expiratory airflow limitation that both vary over time."
      },
      {
        question: "Why can budesonide with formoterol be a reliever?",
        choices: ["Formoterol works within minutes", "It has no steroid", "It lasts only an hour", "Formoterol is an anticholinergic"],
        answer: 0,
        why: "Formoterol is fast, so each puff relieves symptoms and gives a steroid dose."
      },
      {
        question: "GINA Track 1 preferred reliever for adults?",
        choices: ["Salbutamol alone", "Low-dose inhaled steroid with formoterol, as needed", "Oral prednisone", "Montelukast"],
        answer: 1,
        why: "It lowers the risk of severe exacerbations compared with salbutamol alone."
      }
    ],

    related: [
      "respiratory/chronic-obstructive-pulmonary-disease",
      "head-ears-eyes-nose-and-throat/allergic-rhinitis",
      "respiratory/tobacco-use-disorder"
    ]
  }

};
