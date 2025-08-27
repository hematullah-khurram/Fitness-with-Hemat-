document.getElementById("year").textContent = new Date().getFullYear();

function calcBMR(gender, age, weight, height) {
  if (gender === "male") return 10 * weight + 6.25 * height - 5 * age + 5;
  if (gender === "female") return 10 * weight + 6.25 * height - 5 * age - 161;
  return (10 * weight + 6.25 * height - 5 * age - 161 +
          10 * weight + 6.25 * height - 5 * age + 5) / 2;
}

function calcBMI(weight, height) {
  return weight / ((height / 100) ** 2);
}

function macros(weight, calories) {
  const protein = weight * 1.6;
  const fat = weight * 0.9;
  const carbs = (calories - (protein * 4 + fat * 9)) / 4;
  return { protein, carbs, fat };
}

function getPlan(muscle) {
  const plans = {
    full: ["Squats", "Push-ups", "Rows", "Planks"],
    chest: ["Push-ups", "Bench Press", "Chest Fly"],
    back: ["Pull-ups", "Deadlifts", "Rows"],
    shoulders: ["Overhead Press", "Lateral Raises"],
    arms: ["Bicep Curls", "Tricep Dips"],
    legs: ["Squats", "Lunges", "Deadlifts"],
    glutes: ["Hip Thrusts", "Bulgarian Split Squats"],
    core: ["Planks", "Russian Twists", "Leg Raises"]
  };
  return plans[muscle] || plans.full;
}

document.getElementById("generateBtn").addEventListener("click", () => {
  const gender = document.getElementById("gender").value;
  const age = parseInt(document.getElementById("age").value);
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const activity = parseFloat(document.getElementById("activity").value);
  const goal = document.getElementById("goal").value;
  const muscle = document.getElementById("muscle").value;

  if (!age || !weight || !height) {
    alert("Please fill in age, weight, and height.");
    return;
  }

  let bmr = calcBMR(gender, age, weight, height);
  let calories = bmr * activity;
  if (goal === "lose") calories *= 0.85;
  if (goal === "gain") calories *= 1.1;

  const m = macros(weight, calories);
  const bmi = calcBMI(weight, height);

  document.getElementById("calories").textContent = Math.round(calories) + " kcal";
  document.getElementById("macros").textContent =
    `${Math.round(m.protein)}g P / ${Math.round(m.carbs)}g C / ${Math.round(m.fat)}g F`;
  document.getElementById("bmi").textContent = bmi.toFixed(1);

  const ul = document.getElementById("plan");
  ul.innerHTML = "";
  getPlan(muscle).forEach(ex => {
    const li = document.createElement("li");
    li.textContent = ex;
    ul.appendChild(li);
  });
});

document.getElementById("resetBtn").addEventListener("click", () => {
  document.querySelectorAll("input").forEach(i => i.value = "");
  document.getElementById("gender").value = "male";
  document.getElementById("activity").value = "1.2";
  document.getElementById("goal").value = "maintain";
  document.getElementById("muscle").value = "full";
  document.getElementById("calories").textContent = "—";
  document.getElementById("macros").textContent = "—";
  document.getElementById("bmi").textContent = "—";
  document.getElementById("plan").innerHTML = "";
});
// Example Weekly Plan Data
const workoutPlan = {
  Monday: [
    { muscle: "Legs", exercise: "Squats - 3 sets of 12 reps" },
    { muscle: "Core", exercise: "Plank - 3 x 30 seconds" }
  ],
  Tuesday: [
    { muscle: "Chest", exercise: "Push-ups - 3 sets of 15 reps" },
    { muscle: "Triceps", exercise: "Close-grip Push-ups - 3 sets of 12 reps" }
  ],
  Wednesday: [
    { muscle: "Back", exercise: "Rows - 3 sets of 12 reps" },
    { muscle: "Biceps", exercise: "Resistance Band Curls - 3 sets of 12 reps" }
  ],
  Thursday: [
    { muscle: "Core", exercise: "Plank variations - 3 x 45 seconds" },
    { muscle: "Legs", exercise: "Lunges - 3 sets of 10 reps each leg" }
  ],
  Friday: [
    { muscle: "Full Body", exercise: "Burpees - 3 sets of 10 reps" },
    { muscle: "Shoulders", exercise: "Pike Push-ups - 3 sets of 12 reps" }
  ],
  Saturday: [
    { muscle: "Active Recovery", exercise: "Light Jog or Stretching - 20 min" }
  ],
  Sunday: [
    { muscle: "Rest", exercise: "Take a rest day or gentle yoga" }
  ]
};

// Function to render the plan
function renderWorkoutPlan() {
  const planDiv = document.getElementById("plan");
  planDiv.innerHTML = ""; // Clear before rendering

  for (let day in workoutPlan) {
    const dayDiv = document.createElement("div");
    dayDiv.className = "day-plan";

    const heading = document.createElement("h3");
    heading.textContent = day;
    dayDiv.appendChild(heading);

    workoutPlan[day].forEach(item => {
      const p = document.createElement("p");
      p.textContent = `${item.muscle}: ${item.exercise}`;
      dayDiv.appendChild(p);
    });

    planDiv.appendChild(dayDiv);
  }
}

// Call the function on page load
document.addEventListener("DOMContentLoaded", renderWorkoutPlan);
