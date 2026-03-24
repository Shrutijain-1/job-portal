const jobs = [
  {
    title: "Frontend Developer",
    company: "Tech Solutions",
    location: "Mumbai",
    category: "IT",
    description: "Looking for a React developer with 2+ years experience.",
  },

  {
    title: "Marketing Executive",
    company: "Growth Media",
    location: "Delhi",
    category: "Marketing",
    description: "Digital marketing and campaign management.",
  },

  {
    title: "Financial Analyst",
    company: "Finance Corp",
    location: "Bangalore",
    category: "Finance",
    description: "Analyze financial reports and trends.",
  },

  {
    title: "UI Designer",
    company: "Creative Studio",
    location: "Pune",
    category: "Design",
    description: "Design user interfaces for web applications.",
  },
];

const jobList = document.getElementById("jobList");
const filter = document.getElementById("categoryFilter");

function displayJobs(category = "all") {
  jobList.innerHTML = "";

  jobs.forEach((job) => {
    if (category === "all" || job.category === category) {
      const jobCard = document.createElement("div");
      jobCard.classList.add("job");

      jobCard.innerHTML = `
<h3>${job.title}</h3>
<p><b>Company:</b> ${job.company}</p>
<p><b>Location:</b> ${job.location}</p>
<p><b>Category:</b> ${job.category}</p>
<p>${job.description}</p>
<button class="applyBtn" onclick="applyJob('${job.title}')">Apply</button>
`;

      jobList.appendChild(jobCard);
    }
  });
}

filter.addEventListener("change", () => {
  displayJobs(filter.value);
});

function applyJob(title) {
  document.getElementById("applicationForm").style.display = "block";

  document.getElementById("jobTitle").innerText = "Apply for: " + title;

  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: "smooth",
  });
}

document.getElementById("applyForm").addEventListener("submit", (e) => {
  e.preventDefault();

  alert("Application submitted successfully!");

  document.getElementById("applyForm").reset();

  document.getElementById("applicationForm").style.display = "none";
});

displayJobs();
