# 🍽️ DevDine – Restaurant Management Suite

DevDine is a **full-stack restaurant management suite** built for the **Pinnacle Labs Internship**.  
It provides a general user-facing website as well as a staff access portal with powerful management features.

---

## ✨ Features

### 🌐 General Site (User Facing)
- 📋 View restaurant **menu**
- 🎉 Explore upcoming **events**
- 📅 Reserve tables *(coming soon)*

### 🛠️ Staff Access Portal
- 🔑 **JWT stateless authentication** for secure access
- 📝 Full **CRUD** for:
  - Menus
  - Tables
  - Events

---

## 🏗️ Tech Stack

### 🌐 Frontend
<p>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="16" height="16" /> React  
  <br/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="16" height="16" /> TypeScript  
  <br/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" width="16" height="16" /> Tailwind CSS  
</p>

### ⚙️ Backend
<p>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg" width="16" height="16" /> Go (Golang)  
  <br/>
  <img src="https://avatars.githubusercontent.com/u/72213828?s=200&v=4" width="16" height="16" /> Fiber  
</p>

### 🗄️ Database
<p>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" width="16" height="16" /> PostgreSQL  
</p>

### 🔐 Authentication
<p>
  <img src="https://jwt.io/img/pic_logo.svg" width="32" height="16" /> JWT  
</p>

---

## 🗄️ Database Schema

### 📋 Menu
| Column      | Type                    | Nullable | Default                              |
|-------------|-------------------------|----------|--------------------------------------|
| id          | integer (PK)            | not null | nextval('menu_id_seq'::regclass)     |
| name        | varchar(255)            | not null |                                      |
| description | varchar(10000)          |          |                                      |
| price       | double precision        | not null |                                      |

---

### 🎉 Events
| Column      | Type                    | Nullable | Default                               |
|-------------|-------------------------|----------|---------------------------------------|
| id          | integer (PK)            | not null | nextval('events_id_seq'::regclass)    |
| name        | varchar(255)            | not null |                                       |
| timespan    | varchar(50)             | not null |                                       |
| description | varchar(10000)          | not null |                                       |

---

### 📅 Reservations
| Column        | Type                   | Nullable | Default                                         |
|---------------|------------------------|----------|-------------------------------------------------|
| r_id          | integer (PK)           | not null | nextval('reservations_r_id_seq'::regclass)      |
| issuer_name   | varchar(255)           | not null |                                                 |
| issuer_contact| varchar(255)           | not null |                                                 |
| seats         | integer                | not null |                                                 |
| approved      | boolean                | not null |                                                 |

---

### 👥 Staff
| Column        | Type                   | Nullable | Default  |
|---------------|------------------------|----------|----------|
| staff_id      | varchar(4) (PK)        | not null |          |
| staff_name    | varchar(255)           | not null |          |
| staff_password| text                   | not null |          |
| role          | integer                | not null |          |

---

## 🚀 Getting Started

### 🔧 Prerequisites
- Node.js & npm/yarn
- Go (v1.21+ recommended)
- PostgreSQL

### 📥 Installation
```bash
# Clone the repository
git clone https://github.com/Neel2k5/devdine.git
cd devdine
```

#### Frontend
```bash
cd FE
# create .env with respective vars
npm install
npm run dev
```

#### Backend
```bash
cd BE
# create .env with respective vars
go mod tidy
go run main.go
```

Database must be setup with respective tables.

---

## 📌 Roadmap
- [ ] Implement table reservations  
- [ ] Add analytics/dashboard for staff  
- [ ] Improve UI/UX with animations  
- [ ] Deploy on cloud infrastructure  

---

## ⚒️ Work In Progress
- 🔧 **Staff Creation Frontend Integration** → Connect staff creation endpoint to the frontend UI.  
- 📅 **Reservations Backend Integration** → Complete reservation system by connecting frontend with backend logic.  

---

## 🔮 Future Updates
- 📊 **Admin Dashboard** → Track reservations, menu stats, and event management insights.  
- 🌍 **Internationalization (i18n)** → Multi-language support for customers.  
- 🔧 **Staff Creation Frontend Connection** → Hook up staff creation endpoint properly.  
- 📅 **Reservations Backend Enhancements** → Improve and extend reservations backend.  

---

## 🖼️ Frontend UI Peeks
Here are some glimpses of the frontend UI 
 ![Home Page Screenshot](./demo/FEHOME.PNG)  
 ![Menu Page Screenshot](./demo/FEMENU.PNG)  
 ![Reservations Page Screenshot](./demo/FERES.PNG)  
 ![Events Page Screenshot](./demo/FEEVENT.PNG)  
 ![Staff Portal Login Screenshot](./demo/STAFFLOGIN.PNG)  
 ![Staff Portal Login Screenshot](./demo/STAFFPORTALCONTROL.PNG) 
---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!  
Feel free to fork the repo and submit a PR.

---

## 📜 License
This project is licensed under the **MIT License**.
