function checkStatus() {
  const items = document.querySelectorAll("input[type='checkbox']");
  let completed = 0;

  items.forEach(item => {
    if (item.checked) completed++;
  });

  const score = Math.round((completed / items.length) * 100);
  const result = document.getElementById("result");
  const feedback = document.getElementById("feedback");

  result.textContent = `Readiness Score: ${score}%`;

  if (score === 100) {
    result.style.color = "green";
    feedback.textContent = "✅ You are fully ready to submit your hackathon project!";
  } else if (score >= 60) {
    result.style.color = "orange";
    feedback.textContent =
      "⚠️ Almost there. Missing items may lead to disqualification in MLH hackathons.";
  } else {
    result.style.color = "red";
    feedback.textContent =
      "❌ Not ready. Incomplete submissions are often rejected by hackathon organizers.";
  }
}
