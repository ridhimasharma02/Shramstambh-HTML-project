// ============================================================================
// Shram Stambh — JavaScript Fundamentals
// ============================================================================
// This file uses the website's job data to demonstrate core JavaScript topics.
// Run it in a terminal with:
//   node js/fundamentals.js
//
// Note: None of the HTML pages load this script, so the website itself still
// runs on pure HTML and CSS only.
// ============================================================================


// ----------------------------------------------------------------------------
// 1. VARIABLES AND CONSTANTS
// ----------------------------------------------------------------------------
// Use "const" for values that do not change, and "let" for values that do.
const SITE_NAME = "Shram Stambh";
const WORK_DAYS = 26; // Standard working days used to convert monthly pay to daily pay
let jobsShown = 0;    // Updated later inside filterJobs()


// ----------------------------------------------------------------------------
// 2. DATA TYPES (string, number, boolean, array, object)
// ----------------------------------------------------------------------------
// This array holds the same 9 sample jobs displayed on jobs.html.
const jobs = [
  { title: "Mason", city: "Delhi", type: "building", wage: 900, per: "day", urgent: false },
  { title: "Wall Painter", city: "Mumbai", type: "building", wage: 750, per: "day", urgent: true },
  { title: "Electrician Helper", city: "Lucknow", type: "building", wage: 650, per: "day", urgent: false },
  { title: "Plumber", city: "Bengaluru", type: "home", wage: 800, per: "day", urgent: false },
  { title: "Housekeeping Staff", city: "Pune", type: "home", wage: 15500, per: "month", urgent: false },
  { title: "Farm Worker", city: "Ludhiana", type: "farm", wage: 600, per: "day", urgent: true },
  { title: "Factory Helper", city: "Ahmedabad", type: "farm", wage: 14000, per: "month", urgent: false },
  { title: "Loading & Unloading", city: "Kolkata", type: "farm", wage: 700, per: "day", urgent: false },
  { title: "Carpenter", city: "Jaipur", type: "building", wage: 850, per: "day", urgent: false }
];

console.log("--- 1 & 2. Data Types ---");
console.log("SITE_NAME is:", typeof SITE_NAME);
console.log("WORK_DAYS is:", typeof WORK_DAYS);
console.log("job.urgent is:", typeof jobs[0].urgent);
console.log("jobs is an array?", Array.isArray(jobs));
console.log("First job item is:", typeof jobs[0]);


// ----------------------------------------------------------------------------
// 3. OPERATORS AND EXPRESSIONS
// ----------------------------------------------------------------------------
// Converts a job's wage to a daily amount.
// Uses the ternary operator (? :) — if paid monthly, divide by 26 working days.
function toDaily(job) {
  return job.per === "month"
    ? Math.round(job.wage / WORK_DAYS)
    : job.wage;
}


// ----------------------------------------------------------------------------
// 4. STRINGS AND STRING METHODS
// ----------------------------------------------------------------------------
// Formats a wage using Indian number commas (e.g. ₹15,500 per month).
function formatWage(job) {
  return "₹" + job.wage.toLocaleString("en-IN") + " per " + job.per;
}

// Builds a readable title using a template literal and toUpperCase().
const label = (job) => `${job.title.toUpperCase()} in ${job.city}`;

// Common string cleanup and checking methods.
const rawMobileInput = "  9876543210 ";
const cleanMobile = rawMobileInput.trim(); // Removes extra spaces at both ends

console.log("\n--- 4. String Methods ---");
console.log("Trimmed mobile:", cleanMobile, "| Length:", cleanMobile.length);
console.log("Includes 'Paint'?", "Wall Painter".includes("Paint"));
console.log("Padded city:", "delhi".padStart(8, "*"));


// ----------------------------------------------------------------------------
// 5. NUMBERS AND BOOLEAN VALUES
// ----------------------------------------------------------------------------
const sampleAmount = 20.456;

console.log("\n--- 5. Numbers & Booleans ---");
console.log("Two decimals:", sampleAmount.toFixed(2));
console.log("Parsed number:", parseInt("750 rupees", 10));
console.log("Is 900 a whole number?", Number.isInteger(900));
console.log("900 > 850?", 900 > 850, "| !true =", !true);


// ----------------------------------------------------------------------------
// 6. CONDITIONAL STATEMENTS (if / else if / else and switch)
// ----------------------------------------------------------------------------
// Categorizes a daily wage into skill tiers shown in the wage table.
function wageLevel(dailyWage) {
  if (dailyWage >= 850) {
    return "skilled";
  } else if (dailyWage >= 700) {
    return "semi-skilled";
  }
  return "unskilled";
}

// Translates a job category key into Hindi.
function typeInHindi(type) {
  switch (type) {
    case "building":
      return "निर्माण";
    case "home":
      return "घरेलू काम";
    default:
      return "खेत और फ़ैक्ट्री";
  }
}


// ----------------------------------------------------------------------------
// 7. FUNCTIONS, DEFAULT PARAMETERS, AND SCOPE
// ----------------------------------------------------------------------------
// Filters jobs by type and city. Both parameters default to "all".
// Scope example: "count" only exists inside this function (local scope),
// while "jobsShown" is declared at the top of the file (global scope).
function filterJobs(list, type = "all", city = "all") {
  const matchingJobs = list.filter((job) => {
    const matchesType = type === "all" || job.type === type;
    const matchesCity = city === "all" || job.city === city;
    return matchesType && matchesCity;
  });

  const count = matchingJobs.length; // Local variable
  jobsShown = count;                 // Updates global variable

  return matchingJobs;
}


// ----------------------------------------------------------------------------
// 8. ARRAYS AND ARRAY OPERATIONS
// ----------------------------------------------------------------------------
// map: convert every job to its daily wage
const dailyWages = jobs.map(toDaily);

// reduce: add up all daily wages, then divide by total jobs for the average
const totalDailyWage = dailyWages.reduce((sum, wage) => sum + wage, 0);
const averageWage = totalDailyWage / dailyWages.length;

// sort: list all cities in alphabetical order
const cities = jobs.map((job) => job.city).sort();

// filter + map: get titles of urgent jobs only
const urgentJobs = jobs
  .filter((job) => job.urgent)
  .map((job) => job.title);

// Copy the array with [...jobs] before sorting so the original array stays intact
const sortedByWage = [...jobs].sort((a, b) => toDaily(b) - toDaily(a));
const highestPaidJob = sortedByWage[0];


// ----------------------------------------------------------------------------
// 9. OBJECTS AND OBJECT MANIPULATION
// ----------------------------------------------------------------------------
const worker = {
  name: "Ramesh Kumar",
  mobile: "9876543210",
  skills: ["mason"]
};

// Add a new property and append to the nested skills array
worker.city = "Delhi";
worker.skills.push("tiles");

// Destructure properties into standalone variables
const { name, city } = worker;

// Copy the object with spread (...), add experience, and remove mobile for privacy
const profile = { ...worker, experience: "3-5 years" };
delete profile.mobile;

// Regex check: Indian mobile numbers start with 6-9 followed by 9 more digits
const isValidMobile = (mobile) => /^[6-9][0-9]{9}$/.test(mobile);


// ----------------------------------------------------------------------------
// 10. SUMMARY OUTPUT
// ----------------------------------------------------------------------------
const mumbaiBuildingJobs = filterJobs(jobs, "building", "Mumbai");

console.log("\n--- 7 to 10. Job Summary ---");
console.log(
  `${SITE_NAME}: ${jobs.length} total jobs | ${jobsShown} building job in Mumbai: ` +
  `${label(mumbaiBuildingJobs[0])}, ${formatWage(mumbaiBuildingJobs[0])}`
);
console.log(`Average daily wage: ₹${averageWage.toFixed(0)} | Highest: ${highestPaidJob.title}`);
console.log("Urgent jobs:", urgentJobs.join(", "));
console.log("Cities:", cities.join(", "));

console.log("\nAll jobs by skill level & Hindi category:");
jobs.forEach((job) => {
  const daily = toDaily(job);
  console.log(` - ${job.title}: ${wageLevel(daily)}, ${typeInHindi(job.type)}`);
});

console.log("\nWorker profile:");
console.log(`${name} from ${city} | Public fields:`, Object.keys(profile));
console.log("Valid mobile number?", isValidMobile(worker.mobile));
