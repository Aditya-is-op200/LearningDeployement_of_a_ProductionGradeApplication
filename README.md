# 🚀 Learning Deployment of a Production Grade Application

This repository documents my journey of learning how to prepare an **Express.js** application for production deployment.

Instead of only creating routes, this project focuses on concepts that make an application production-ready, such as managing environment variables, using Nodemon for development, ignoring sensitive files, and understanding the development workflow.

---

# 📚 Concepts Covered

- Express.js Server
- Express Routing
- `res.send()`
- `res.json()`
- Environment Variables using **dotenv**
- `.gitignore`
- `.env` vs `.env.example`
- Nodemon
- Development vs Production
- Git & GitHub Workflow
- Returning JSON Responses

---

# 🛠 Tech Stack

- Node.js
- Express.js
- Dotenv
- Nodemon
- Git
- GitHub

---

# 📂 Project Structure

```
CHAI AUR DEPLOY/
│
├── assets/
│   ├── home-route.png
│   ├── twitter-route.png
│   ├── login-route.png
│   └── github-json-response.png
│
├── .env
├── .env.example
├── .gitignore
├── README.md
├── index.js
├── package.json
└── package-lock.json
```

---

# ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/Aditya-is-op200/LearningDeployement_of_a_ProductionGradeApplication.git
```

### Move into the project

```bash
cd LearningDeployement_of_a_ProductionGradeApplication
```

### Install dependencies

```bash
npm install
```

---

# 🔐 Environment Variables

Create a `.env` file in the project root.

Example:

```env
PORT=3000
DB_NAME=your_database_name
DB_PASSWORD=your_database_password
JWT_SECRET=your_jwt_secret
```

> **Note**
>
> The actual `.env` file is ignored by Git for security reasons.
>
> A `.env.example` file is provided as a template.

---

# ▶️ Running the Project

## Development Mode

```bash
npm run dev
```

Uses **Nodemon**, so the server automatically restarts whenever files are saved.

---

## Production Mode

```bash
npm start
```

Runs the application using Node.js.

---

# 📌 Available Scripts

| Command | Description |
|----------|-------------|
| npm run dev | Starts server using Nodemon |
| npm start | Starts server using Node |
| npm run shuru | Custom script to start server |
| npm test | Default npm test script |

---

# 🌐 Available Routes

## 🏠 Home Route

**Endpoint**

```
GET /
```

Returns a simple welcome message.

```javascript
app.get('/', (req, res) => {
    res.send('Hello HomePageWorld!');
});
```

### Output

<p align="center">
<img src="./assets/home-route.png" width="900">
</p>

---

## 🐦 Twitter Route

**Endpoint**

```
GET /twitter
```

Returns a simple text response.

```javascript
app.get('/twitter', (req, res) => {
    res.send('hello twitter');
});
```

### Output

<p align="center">
<img src="./assets/twitter-route.png" width="900">
</p>

---

## 🔑 Login Route

**Endpoint**

```
GET /login
```

Returns HTML using `res.send()`.

```javascript
app.get('/login', (req, res) => {
    res.send('<h1>Hello , Login at Chai aur code</h1>');
});
```

### Output

<p align="center">
<img src="./assets/login-route.png" width="900">
</p>

---

## 🌐 GitHub Route

**Endpoint**

```
GET /github
```

Returns a JSON object using `res.json()`.

```javascript
app.get('/github', (req, res) => {
    res.json(githubData);
});
```

### Output

<p align="center">
<img src="./assets/github-json-response.png" width="900">
</p>

---

# 📦 Dependencies

All required packages are listed inside `package.json`.

Simply run

```bash
npm install
```

to install them.

Dependencies used:

- Express
- Dotenv

Development Dependency:

- Nodemon

---

# 📁 Important Files

## `.env`

Contains environment variables such as:

- PORT
- Database Credentials
- JWT Secret

This file **should never be uploaded** to GitHub.

---

## `.env.example`

Acts as a reference for developers to know which environment variables are required.

---

## `.gitignore`

Prevents unnecessary or sensitive files from being pushed.

Ignored files include:

- node_modules/
- .env

---

## `package.json`

Contains

- project metadata
- scripts
- dependencies
- devDependencies

---

# 🚀 Git Workflow

After making changes:

```bash
git status

git add .

git commit -m "Your Commit Message"

git push origin main
```

---

# 💡 Key Learnings

- Built an Express server
- Created multiple routes
- Returned HTML using `res.send()`
- Returned JSON using `res.json()`
- Used Dotenv for environment variables
- Configured Nodemon for development
- Learned why `.env` should never be pushed
- Created `.env.example`
- Understood the difference between Development and Production environments
- Managed dependencies using `package.json`
- Uploaded the project to GitHub

---

# 👨‍💻 Author

## Aditya Singh

GitHub

https://github.com/Aditya-is-op200

---

# ⭐ If you found this repository useful, feel free to star it!