# 📝 To-Do App (Dockerized)

A simple and responsive To-Do web application built using **HTML, CSS, and JavaScript**, containerized with **Docker** for easy deployment.

---

## 🚀 Features

* Add new tasks
* Delete tasks
* Clean and simple UI
* Lightweight and fast
* Runs inside a Docker container

---

## 🛠️ Tech Stack

* HTML
* CSS
* JavaScript
* Docker (Nginx)

---

## 📁 Project Structure

```
todo-app/
 ├── index.html
 ├── style.css
 ├── script.js
 └── Dockerfile
```

---

## 🐳 Run with Docker

### 1. Clone the repository

```
git clone <your-repo-link>
cd todo-app
```

### 2. Build Docker image

```
docker build -t todo-app .
```

### 3. Run container

```
docker run -d -p 80:80 --name todo-container todo-app
```

---

## 🌐 Access the App

Open your browser and go to:

```
http://localhost
```

Or (for cloud/EC2):

```
http://<your-public-ip>
```

---

## ⚙️ Requirements

* Docker installed on your system

---

## 📌 Future Improvements

* Save tasks using localStorage
* Edit/update tasks
* Mark tasks as completed
* Add better UI styling

---

## 📄 License

This project is open-source and free to use.
