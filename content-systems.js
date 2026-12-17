// Every body system and condition on the site, in the order they appear.
//
// A condition can be written two ways:
//   "Gout"                                  just the name
//   { name: "Impetigo", old: "impitego" }   when the old Google Site used a different address
//
// Add "topics" for sub-pages, for example Diarrhea > Traveller's Diarrhea.
// A condition with topics has no page of its own. Its optional "about" line
// shows at the top of each of its sub-topic pages.
// Add "semester" (1 or 2) to group systems by semester in the browser.

var RR = window.RR || {};

RR.systems = [
  // Year 1
  {
    year: 1,
    name: "Intro to Infectious Diseases",
    old: "intro-to-infectious-diseases-iid",
    conditions: [
      "Community-Acquired Pneumonia",
      { name: "Clostridioides difficile Infection", old: "c-difficile" },
      "Urinary Tract Infection",
      "Vaginal Infections"
    ]
  },
  {
    year: 1,
    name: "Musculoskeletal",
    old: "musculoskeletal-msk",
    conditions: [
      "Acute Pain",
      "Bone and Joint Infections",
      "Gout",
      { name: "Low Back and Neck Pain", old: "low-backneck-pain" },
      "Osteoarthritis",
      "Rheumatoid Arthritis"
    ]
  },
  {
    year: 1,
    name: "Dermatology",
    old: "dermatology-derm",
    conditions: [
      "Acne",
      "Atopic Dermatitis",
      "Fungal Nail Infection",
      "Fungal Skin Infections",
      { name: "Impetigo", old: "impitego" },
      "Lice and Scabies",
      "Psoriasis",
      "Rosacea",
      "Skin and Soft Tissue Infections"
    ]
  },
  {
    year: 1,
    name: "Head, Ears, Eyes, Nose and Throat",
    old: "head-ears-eyes-nose-throat-heent",
    conditions: [
      "Allergic Rhinitis",
      "Conjunctivitis",
      "Dry Eyes",
      "Eyelid Conditions",
      "Glaucoma",
      "Oral Candidiasis",
      "Otitis Media",
      "Pharyngitis",
      "Sinusitis"
    ]
  },
  {
    year: 1,
    name: "Hematology",
    old: "hematology-heme",
    conditions: [
      { name: "Vitamin B12 Deficiency Anemia", old: "vit-b12-deficiency-anemia" },
      "Heparin-Induced Thrombocytopenia",
      "Iron Deficiency Anemia",
      { name: "Venous Thromboembolism Prophylaxis", old: "vte-prophylaxis" },
      { name: "Venous Thromboembolism Treatment", old: "vte-treatment" }
    ]
  },

  // Year 2, in teaching order
  {
    year: 2,
    semester: 1,
    name: "Respiratory",
    old: "respiratory-resp",
    conditions: [
      "Asthma",
      "Chronic Obstructive Pulmonary Disease",
      "Cough and Cold",
      "COVID-19",
      "Cystic Fibrosis",
      "Hospital-Acquired Pneumonia",
      "Influenza",
      { name: "Pertussis, Croup, Bronchiolitis and Bronchitis", old: "pertussis-croup-bronchiolitis-bronchitis" },
      "Pulmonary Arterial Hypertension",
      { name: "Respiratory Syncytial Virus", old: "respiratory-syncytial-virus-rsv" },
      "Tobacco Use Disorder"
    ]
  },
  {
    year: 2,
    semester: 1,
    name: "Cardiovascular",
    old: "cardiovascular-cv",
    conditions: [
      "Angina",
      "Atrial Fibrillation",
      "Dyslipidemia",
      { name: "Heart Failure", old: "Heart-Failure" },
      "Hypertension",
      "Pericarditis and Myocarditis",
      "Post Myocardial Infarction",
      "Potassium Disorders",
      "Sodium and Water Therapeutics"
    ]
  },
  {
    year: 2,
    semester: 2,
    name: "Nephrology",
    old: "nephrology-nephro",
    conditions: [
      "Acute Kidney Injury",
      "Anemia of Chronic Kidney Disease",
      "Chronic Kidney Disease",
      "Chronic Kidney Disease Symptom Management",
      "Cardiovascular Disease in Chronic Kidney Disease",
      "Metabolic Acidosis and Hyperuricemia in Chronic Kidney Disease",
      "Mineral Bone Disease in Chronic Kidney Disease"
    ]
  },
  {
    year: 2,
    semester: 2,
    name: "Endocrinology",
    old: "endocrinology-endo",
    conditions: [
      "Adrenal Disorders",
      "Diabetes",
      "Diabetic Nephropathy",
      "Osteoporosis",
      "Thyroid Disorders"
    ]
  },
  {
    year: 2,
    semester: 2,
    name: "Neurology",
    old: "neurology-neuro",
    conditions: [
      { name: "Acute and Chronic Pain", old: "acute-chronic-pain" },
      "Dementia",
      "Insomnia",
      "Migraines",
      "Multiple Sclerosis",
      "Parkinson's Disease",
      "Seizures"
    ]
  },

  // Year 3
  {
    year: 3,
    name: "Gastrointestinal",
    old: "gastrointestinal-gi",
    conditions: [
      "Cirrhosis",
      "Constipation",
      { name: "Diarrhea", topics: ["Traveller's Diarrhea"] },
      "Dyspepsia",
      "Gastroesophageal Reflux Disease",
      "Gastrointestinal Bleed",
      "Hemorrhoids",
      {
        name: "Inflammatory Bowel Disease",
        about: "Crohn's disease and ulcerative colitis.",
        topics: ["Crohn's Disease", "Ulcerative Colitis"]
      },
      // Listed on the old site as "Inflammatory Bowel Syndrome". Confirm before launch.
      { name: "Irritable Bowel Syndrome", old: "inflammatory-bowel-syndrome" },
      "Intra-Abdominal Infections",
      { name: "Nausea and Vomiting", old: "nausea-vomiting" },
      { name: "Oral Conditions", topics: ["Aphthous Ulcers", "Herpes Labialis", "Xerostomia"] },
      "Peptic Ulcer Disease"
    ]
  },
  {
    year: 3,
    name: "Reproductive, Sexual and Genitourinary Health",
    old: "reproductive-sexual-and-genitourinary-health-rhshgu",
    conditions: [
      "Abortion",
      "Benign Prostatic Hypertrophy",
      "Contraception",
      "Erectile Dysfunction",
      "Menopause",
      "Overactive Bladder",
      "Sexually Transmitted Infections",
      "Urinary Incontinence"
    ]
  },
  {
    year: 3,
    name: "Oncology",
    old: "oncology-onc",
    conditions: [
      "Anemia",
      { name: "Chemotherapy-Induced Diarrhea", old: "chemo-induced-diarrhea" },
      "Febrile Neutropenia",
      "Mucositis",
      "Chemotherapy-Induced Nausea and Vomiting",
      "Thrombocytopenia",
      "Thrombosis"
    ]
  },
  {
    year: 3,
    name: "Psychiatry",
    old: "psychiatry-psych",
    conditions: [
      "Anxiety",
      { name: "Attention-Deficit/Hyperactivity Disorder", old: "attention-deficithyperactivity-disorder" },
      { name: "Bipolar Disorder", old: "bipolar" },
      "Major Depressive Disorder",
      "Schizophrenia",
      { name: "Substance Use Disorder", topics: ["Alcohol Use Disorder", "Opioid Use Disorder"] }
    ]
  },
  {
    year: 3,
    name: "Special Infectious Diseases",
    old: "special-infectious-disease-sid",
    conditions: [
      "Endocarditis",
      "Hepatitis B",
      "Hepatitis C",
      {
        name: "HIV Opportunistic Infections",
        old: "human-immunodeficiency-virus-opportunistic-infections",
        about: "Infections in people with a weakened immune system.",
        topics: ["Candidiasis", "Mycobacterium Avium Complex", "Pneumocystis Jirovecii Pneumonia", "Toxoplasma Encephalitis"]
      },
      { name: "HIV Treatment", old: "human-immunodeficiency-virus-treatment" },
      "Line Infection",
      "Meningitis",
      "Sepsis",
      "Tuberculosis"
    ]
  },
  {
    year: 3,
    name: "Toxicology",
    old: "toxicology-tox",
    conditions: [
      { name: "General Approach to Poisoning", old: "general-approach" },
      {
        name: "Drug-Specific Poisoning",
        old: "drug-specific",
        topics: ["Acetaminophen", "Alcohol", { name: "Salicylates", old: "salicylate" }, "Tricyclic Antidepressants"]
      }
    ]
  }
];
