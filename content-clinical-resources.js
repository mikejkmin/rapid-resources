// The clinical resources page.
// "about" is one line. "note" shows when you hover. Leave "about" empty if it still needs one.

var RR = window.RR || {};

RR.clinicalResources = [
  { name: "CPS", type: "Reference", access: "UBC login", about: "Canadian drug and treatment reference", note: "Very broad. Check it against the condition's guideline." },
  { name: "RxFiles", type: "Reference", access: "Paid", about: "Charts, dosing and prices", note: "A UBC favourite. Print copy available." },
  { name: "DynaMed", type: "Reference", access: "UBC login", about: "Condition overviews by specialty", note: "American." },
  { name: "UpToDate", type: "Reference", access: "UBC login", about: "Diagnosis and treatment, graded evidence", note: "American. Check doses against a Canadian source." },
  { name: "Lexicomp", type: "Drug info", access: "UBC login", about: "Dosing and special populations", note: "American. Check doses against a Canadian source." },
  { name: "DrugBank", type: "Drug info", access: "Free", about: "Pharmacokinetics and drug targets", note: "Good for mechanism questions." },
  { name: "BC Children's dosing", type: "Dosing", access: "To confirm", about: "Neonatal and pediatric doses", note: "Made by the hospital's pharmacy staff." },
  { name: "Drug Search", type: "Coverage", access: "To confirm", about: "BC coverage and cost", note: "Includes Special Authority forms." },
  { name: "Natural Medicines", type: "Natural products", access: "UBC login", about: "Evidence and interactions", note: "Long pages. Use Ctrl+F." },
  { name: "Briggs", type: "Pregnancy", access: "To confirm", about: "", note: "" },
  { name: "Lexi-Drugs", type: "Drug info", access: "To confirm", about: "", note: "" },
  { name: "Martindale", type: "Drug info", access: "To confirm", about: "", note: "" },
  { name: "Trissel's", type: "IV compatibility", access: "To confirm", about: "", note: "" }
];
