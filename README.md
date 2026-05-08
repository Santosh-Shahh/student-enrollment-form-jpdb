<p align="center">
  <img src="https://login2explore.com/jpdb/docs/images/jpdb_logo.png" alt="JsonPowerDB Logo" width="200">
</p>

<h1 align="center">📚 Student Enrollment Form</h1>

<p align="center">
  <b>A Micro Project built with JsonPowerDB — Real-time, High-Performance, REST API Database</b>
</p>

<p align="center">
  <a href="https://login2explore.com/jpdb/docs.html"><img src="https://img.shields.io/badge/JPDB-v0.3.2-blue?style=for-the-badge&logo=json&logoColor=white" alt="JPDB Version"></a>
  <a href="#"><img src="https://img.shields.io/badge/Bootstrap-3.4.1-purple?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap"></a>
  <a href="#"><img src="https://img.shields.io/badge/jQuery-3.5.1-0769AD?style=for-the-badge&logo=jquery&logoColor=white" alt="jQuery"></a>
  <a href="#"><img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License"></a>
</p>

<p align="center">
  <a href="#-description">Description</a> •
  <a href="#-about-jsonpowerdb">About JPDB</a> •
  <a href="#-features">Features</a> •
  <a href="#%EF%B8%8F-how-it-works">How It Works</a> •
  <a href="#-project-setup">Setup</a> •
  <a href="#-sources">Sources</a>
</p>

---

## 📝 Description

This project is a **Student Enrollment Form** web application that performs **CRUD operations** using **[JsonPowerDB](https://login2explore.com/jpdb/)** as the backend database. It stores student data in the `STUDENT-TABLE` relation of the `SCHOOL-DB` database.

> _"This project demonstrates the basics of JsonPowerDB and how to use JPDB for database CRUD operations via simple REST API calls."_

The form provides three control buttons — **\[Save\]**, **\[Update\]**, and **\[Reset\]** — and implements intelligent primary key detection to automatically switch between insert and update modes.

---

## 💡 About JsonPowerDB

[JsonPowerDB](https://login2explore.com/jpdb/) is a **Real-time, High-Performance, Lightweight and Simple to Use, REST API based Multi-mode DBMS**. It supports and advocates for true serverless and target-independent computing.

### Why JsonPowerDB?

| Benefit | Description |
|:--------|:------------|
| 🚀 **High Performance** | Serverless support for fast development & reduced complexity |
| 📦 **Schema-free** | Easy to maintain, no rigid schema definitions needed |
| 🔄 **Multi-mode** | Document DB, Key-Value DB, RDBMS support in a single instance |
| 💰 **Low Development Cost** | Zero coding at backend, minimizes development time |
| ⚡ **Built-in Caching** | High-performance data retrieval with in-built caching |
| 🌐 **REST API** | Simple JSON-based API, accessible from any platform |
| 🔗 **Interoperability** | Minimizes complexity of different types of data integration |

---

## ✨ Features

- 🔑 **Primary Key Validation** — Roll No. is verified against the database in real-time
- 🔍 **Smart Detection** — Automatically identifies if a record is new or existing
- 💾 **Save** — Insert new student records using JPDB `PUT` command
- ✏️ **Update** — Modify existing records using JPDB `UPDATE` command
- 🔄 **Reset** — Clear all fields and return to initial state
- ✅ **Form Validation** — Ensures no empty fields before any database operation
- 📱 **Responsive** — Fully responsive design for desktop, tablet, and mobile
- 🎨 **Premium UI** — Dark glassmorphism theme with smooth micro-animations

---

## 📋 Input Fields

| # | Field Name | Input Type | Description |
|:-:|:-----------|:-----------|:------------|
| 1 | **Roll No.** | `Text` | 🔑 Primary Key — Unique student identifier |
| 2 | **Full Name** | `Text` | Student's complete name |
| 3 | **Class** | `Text` | Current class or grade |
| 4 | **Birth Date** | `Date` | Student's date of birth |
| 5 | **Address** | `Textarea` | Residential address |
| 6 | **Enrollment Date** | `Date` | Date of enrollment in school |

---

## 🗄️ Database Configuration

| Property | Value |
|:---------|:------|
| **Database Name** | `SCHOOL-DB` |
| **Relation Name** | `STUDENT-TABLE` |
| **Primary Key** | `Roll-No` |
| **API Base URL** | `http://api.login2explore.com:5577` |

### JPDB API Commands Used

| Operation | Command | Endpoint | Library Method |
|:----------|:--------|:---------|:---------------|
| Check Record | `GET_BY_KEY` | `/api/irl` | `createGET_BY_KEYRequest()` |
| Insert Record | `PUT` | `/api/iml` | `createPUTRequest()` |
| Modify Record | `UPDATE` | `/api/iml` | `createUPDATERecordRequest()` |

---

## ⚙️ How It Works

```
                        ┌─────────────────────┐
                        │    PAGE LOAD /       │
                        │    RESET CLICK       │
                        └──────────┬──────────┘
                                   │
                                   ▼
                   ┌───────────────────────────────┐
                   │     INITIAL STATE              │
                   │  • Roll No. field → ENABLED    │
                   │  • Other fields  → DISABLED    │
                   │  • All buttons   → DISABLED    │
                   │  • Cursor → Roll No. field     │
                   └───────────────┬───────────────┘
                                   │
                          Enter Roll No.
                         (Tab / Enter key)
                                   │
                                   ▼
                        ┌─────────────────────┐
                        │    GET_BY_KEY        │
                        │  (Check Database)    │
                        └────────┬────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │                         │
                    ▼                         ▼
            ❌ NOT FOUND                ✅ FOUND
                    │                         │
                    ▼                         ▼
         ┌──────────────────┐    ┌──────────────────────┐
         │   💾 SAVE MODE    │    │   ✏️ UPDATE MODE       │
         │                  │    │                      │
         │  Enable:         │    │  Auto-fill form      │
         │  • All fields    │    │  with existing data   │
         │  • [Save] btn    │    │                      │
         │  • [Reset] btn   │    │  Enable:             │
         │                  │    │  • All fields         │
         │  Disable:        │    │  • [Update] btn      │
         │  • [Update] btn  │    │  • [Reset] btn       │
         └────────┬─────────┘    │                      │
                  │              │  Disable:            │
                  ▼              │  • Roll No. field    │
            Fill Form            │  • [Save] btn        │
                  │              └──────────┬───────────┘
                  ▼                         │
            Click [Save]              Modify Fields
                  │                         │
                  ▼                         ▼
            PUT Request              Click [Update]
                  │                         │
                  ▼                         ▼
                  │                  UPDATE Request
                  │                         │
                  └────────────┬────────────┘
                               │
                               ▼
                     ✅ SUCCESS MESSAGE
                               │
                               ▼
                      🔄 AUTO RESET FORM
```

---

## 🛠️ Technologies Used

| Technology | Version | Purpose |
|:-----------|:--------|:--------|
| <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white"> | 5 | Page structure & semantic markup |
| <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white"> | 3 | Custom styling, glassmorphism & animations |
| <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black"> | ES6 | Application logic & DOM manipulation |
| <img src="https://img.shields.io/badge/jQuery-0769AD?style=flat&logo=jquery&logoColor=white"> | 3.5.1 | AJAX requests & event handling |
| <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=flat&logo=bootstrap&logoColor=white"> | 3.4.1 | Responsive grid system |
| <img src="https://img.shields.io/badge/JsonPowerDB-00599C?style=flat&logo=json&logoColor=white"> | 0.3.2 | Backend REST API database |

---

## 🚀 Project Setup

### Prerequisites

- ✅ A [JsonPowerDB account](http://api.login2explore.com:5577/user/index.html)
- ✅ A valid **Connection Token** from the JPDB Dashboard
- ✅ Any modern web browser (Chrome, Firefox, Edge, Safari)

### Step-by-Step Installation

**1️⃣ Clone the repository**
```bash
git clone https://github.com/your-username/student-enrollment-form-jpdb.git
cd student-enrollment-form-jpdb
```

**2️⃣ Get your Connection Token**
- Login to [JPDB Dashboard](http://api.login2explore.com:5577/user/index.html)
- Navigate to **Tools** → **Tokens** tab
- Select `Connection Token` from the dropdown
- Copy your token from the table

**3️⃣ Configure the token**

Open `app.js` and replace the token value on **line 14**:
```javascript
const connToken = "YOUR_CONNECTION_TOKEN_HERE";
```

**4️⃣ Launch the application**

Simply open `index.html` in your web browser — **no server required!**

### 📁 Project Structure

```
student-enrollment-form-jpdb/
│
├── 📄 index.html       →  Main HTML page with form layout
├── 🎨 style.css        →  Premium dark-themed custom styles
├── ⚡ app.js           →  JavaScript logic & JPDB API integration
└── 📖 README.md        →  Project documentation (you are here!)
```

---

## 📦 Release History

| Version | Date | Description |
|:--------|:-----|:------------|
| **1.0.0** | 2026-05-08 | 🎉 Initial release — Student Enrollment Form with Save, Update & Reset functionality using JsonPowerDB |

---

## 📊 Project Status

✅ **Complete** — The project is fully functional and ready for use. All features (Save, Update, Reset, Validation) have been implemented and tested successfully against the JsonPowerDB backend.

---

## 📖 Sources

| Resource | Link |
|:---------|:-----|
| JsonPowerDB Documentation | [login2explore.com/jpdb/docs.html](https://login2explore.com/jpdb/docs.html) |
| Introduction to JPDB — V2.0 | [careers.login2explore.com](https://careers.login2explore.com/) |
| JPDB API Dashboard | [api.login2explore.com](http://api.login2explore.com:5577/user/index.html) |
| jpdb-commons.js v0.0.4 | [jpdb-commons.js](https://login2explore.com/jpdb/resources/js/0.0.4/jpdb-commons.js) |
| Bootstrap 3.4.1 | [getbootstrap.com](https://getbootstrap.com/docs/3.4/) |
| jQuery 3.5.1 | [jquery.com](https://jquery.com/) |

---

<p align="center">
  Made with ❤️ by <b>Santosh Shah</b> | Powered by <a href="https://login2explore.com/jpdb/">JsonPowerDB</a>
</p>
