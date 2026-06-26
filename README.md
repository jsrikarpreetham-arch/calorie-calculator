<h1>Calorie Calculator</h1>
A simple, easy-to-use Calorie Calculator that estimates daily calorie needs and tracks meal calories. It supports Basal Metabolic Rate (BMR) + activity factor calculation, per-meal calorie entries, and a simple daily summary.

<h1>Features</h1>
Calculate daily calorie requirement using Mifflin–St Jeor formula (BMR) with activity multipliers.

Add meal entries (breakfast, lunch, dinner, snacks) and sum daily intake.

Compare intake vs recommended calories and show surplus/deficit.

Simple CLI / Web UI (adjustable) and modular code for easy integration.

<h1>Quick start</h1>
Clone the repo and enter the project directory.

git clone <your-repo-url>

cd calorie-calculator

Install dependencies (example for Node.js / Python — pick one that matches your project).

Node.js (example): npm install

Python (example): python -m venv venv && source venv/bin/activate && pip install -r requirements.txt

<h1>Run the app:</h1>

Node.js: npm start

Python (Flask): flask run

Open your browser at http://localhost:3000 (or the address printed by your server) or use the CLI as described in the Usage section.

<h1>Usage</h1>
Web UI: Enter age, sex, weight, height, and activity level, then press Calculate to get daily recommended calories. Add meal items with calorie values to track intake for the day.

CLI example (Python):

python calorie_cli.py --age 30 --sex male --weight 75 --height 175 --activity moderate

Data format for meal entries (JSON example):
{ "date": "2026-06-26",
"meals": [
{"name": "Breakfast", "items": [{"name": "Oatmeal", "cal": 150}, {"name": "Banana", "cal": 100}]},
{"name": "Lunch", "items": [{"name": "Grilled chicken", "cal": 350}]}
]
}

<h2>Calculation details
BMR (Mifflin–St Jeor):</h2>

For men: BMR = 10 * weight(kg) + 6.25 * height(cm) - 5 * age + 5

For women: BMR = 10 * weight(kg) + 6.25 * height(cm) - 5 * age - 161

Activity multipliers:

Sedentary (little or no exercise): 1.2

Lightly active (light exercise/sports 1–3 days/week): 1.375

Moderately active (moderate exercise 3–5 days/week): 1.55

Very active (hard exercise 6–7 days/week): 1.725

Extra active (very hard exercise & physical job): 1.9

Daily recommended calories = BMR * activity_multiplier

API (if included)
POST /calculate

Body: { "age": 30, "sex": "male", "weight": 75, "height": 175, "activity": "moderate" }

Response: { "bmr": 1700, "recommended": 2635 }

POST /meals

Body: see "Data format for meal entries"

Response: daily totals and comparison vs recommended

<h2>Configuration</h2>
.env variables (example)

PORT=3000

DATABASE_URL=sqlite:///data.db

SECRET_KEY=your-secret

Change defaults in config/settings.py or config.js.

Development
Branching: Use feature branches and open pull requests against main.

Linting and formatting:

Node.js: ESLint + Prettier

Python: flake8 + black

<h1>Tests:</h1>

Run unit tests with pytest (Python) or npm test (Node.js).

Example output
<h2>Calculation:</h2>

Input: 30 years, male, 75 kg, 175 cm, moderately active

BMR = 1075 + 6.25175 - 5*30 + 5 = 1668.75 (rounded)

Recommended = 1669 * 1.55 = 2587 kcal/day

<h2>Daily tracking:</h2>

Intake = 2200 kcal, Remaining = 387 kcal under recommended

Data storage
Local JSON, SQLite, or a server DB (Postgres / MySQL). Example schema:

users(id, age, sex, weight, height, activity)

meals(id, user_id, date, meal_type, calories, description)

<h3>Security & Privacy</h3>
Do not store sensitive personal data unless necessary; if you do, secure it with encryption and access controls.

Provide an option to export and delete personal data.

https://www.apache.org/licenses/LICENSE-2.0

Contact:+918074848410 
 
 Maintainer:Srikar Preetham — jsrikarpreetham@gmail.com


<h2>Summary:</h2>

I am using React for the frontend and Node js for the backend

Can you provide a Python version using Flask and SQLAlchemy instead

I want to build this as a command line tool using only Python

Please add a section for testing using Jest and Supertest for my app

I prefer a Django implementation with a PostgreSQL database setup


