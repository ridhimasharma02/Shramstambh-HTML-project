// Shram Stambh: JavaScript fundamentals, using the website's own job data.
// Run it with: node js/fundamentals.js
// The pages don't load this file, so the website still works with HTML and CSS only.

// Variables and constants
const SITE_NAME = "Shram Stambh";
const WORK_DAYS = 26; // working days in a month
let jobsShown = 0;

// Data types: string, number, boolean, array, object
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
console.log(typeof SITE_NAME, typeof WORK_DAYS, typeof jobs[0].urgent, Array.isArray(jobs), typeof jobs[0]);

// Operators and expressions: a monthly wage becomes a daily wage
const toDaily = (job) => (job.per === "month" ? Math.round(job.wage / WORK_DAYS) : job.wage);

// Strings and string methods
function formatWage(job) {
  return "₹" + job.wage.toLocaleString("en-IN") + " per " + job.per;
}
const label = (job) => `${job.title.toUpperCase()} in ${job.city}`;
const typed = "  9876543210 ";
console.log(typed.trim(), typed.trim().length, "Wall Painter".includes("Paint"), "delhi".padStart(8, "*"));

// Numbers and boolean values
const price = 20.456;
console.log(price.toFixed(2), parseInt("750 rupees"), Number.isInteger(900), 900 > 850, !true);

// Conditional statements
function wageLevel(dailyWage) {
  if (dailyWage >= 850) {
    return "skilled";
  } else if (dailyWage >= 700) {
    return "semi-skilled";
  }
  return "unskilled";
}

function typeInHindi(type) {
  switch (type) {
    case "building": return "निर्माण";
    case "home": return "घरेलू काम";
    default: return "खेत और फ़ैक्ट्री";
  }
}

// Functions and scope: count is local, jobsShown is global
function filterJobs(list, type = "all", city = "all") {
  let count = 0;
  const result = list.filter((job) => {
    const typeOk = type === "all" || job.type === type;
    const cityOk = city === "all" || job.city === city;
    return typeOk && cityOk;
  });
  for (const job of result) {
    count++;
  }
  jobsShown = count;
  return result;
}

// Arrays and array operations
const daily = jobs.map(toDaily);
const average = daily.reduce((sum, wage) => sum + wage, 0) / daily.length;
const cities = jobs.map((job) => job.city).sort();
const urgent = jobs.filter((job) => job.urgent).map((job) => job.title);
const highest = [...jobs].sort((a, b) => toDaily(b) - toDaily(a))[0];

// Objects and object manipulation
const worker = { name: "Ramesh Kumar", mobile: "9876543210", skills: ["mason"] };
worker.city = "Delhi";
worker.skills.push("tiles");
const { name, city } = worker;
const profile = { ...worker, experience: "3-5 years" };
delete profile.mobile;
const isValidMobile = (mobile) => /^[6-9][0-9]{9}$/.test(mobile);

// Output
const mumbai = filterJobs(jobs, "building", "Mumbai");
console.log(`${SITE_NAME}: ${jobs.length} jobs, ${jobsShown} building job in Mumbai: ${label(mumbai[0])}, ${formatWage(mumbai[0])}`);
console.log("Average daily wage: ₹" + average.toFixed(0), "| Highest:", highest.title, "| Urgent:", urgent.join(", "));
console.log("Cities:", cities.join(", "));
jobs.forEach((job) => console.log(` - ${job.title}: ${wageLevel(toDaily(job))}, ${typeInHindi(job.type)}`));
console.log(name, "from", city, Object.keys(profile), "valid mobile?", isValidMobile(worker.mobile));
