const API_URL = "https://sarkari-jobs-api-scby.onrender.com/api/jobs";

const jobList = document.getElementById("jobList");
const searchInput = document.getElementById("searchInput");

let allJobs = [];

// Fetch Jobs
async function fetchJobs() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    allJobs = Array.isArray(data) ? data : [];
    renderJobs(allJobs);
  } catch (e) {
    jobList.innerHTML = "<p style='color:red;'>❌ Jobs load nahi ho rahi.</p>";
  }
}

// Render Jobs
function renderJobs(jobs) {
  jobList.innerHTML = "";
  jobs.forEach(job => {
    const div = document.createElement("div");
    div.className = "job-card";
    div.innerHTML = `
      <h3>${job.title || "Sarkari Job"}</h3>
      <p>${job.date || ""}</p>
      <button class="btn" onclick="openJobWithAd('${job.link || "#"}')">
        View Details
      </button>
    `;
    jobList.appendChild(div);
  });
}

// Popup + Redirect (Popup me ❌ network control karta hai)
function openJobWithAd(url) {
  window.open(
    "https://www.effectivegatecpm.com/eeg49z2vit?key=7f6552fcca809679f59bb1bfcbbe9268",
    "_blank"
  );

  setTimeout(() => {
    if (url && url !== "#") {
      window.location.href = url;
    }
  }, 1500);
}

// Search
searchInput.addEventListener("input", function () {
  const v = this.value.toLowerCase();
  const filtered = allJobs.filter(j =>
    (j.title || "").toLowerCase().includes(v)
  );
  renderJobs(filtered);
});

// Load
fetchJobs();