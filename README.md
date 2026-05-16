# 📱 Phone Number LookUp

A React + Vite frontend application that validates and provides detailed information about phone numbers worldwide. It leverages external APIs to enrich phone numbers with details like carrier, local/international formatting, phone type, and timezones.

## ✨ Features

- ✅ **Phone Number Validation:** Validates phone numbers with and without country codes.
- 📋 **Detailed Formats:** Displays both International and National number formats.
- 🌍 **Location Intelligence:** Identifies Country, Region, and Capital City.
- 📡 **Carrier Lookup:** Detects the carrier network and line type (Mobile, Landline, etc.).
- 🕒 **Timezone Support:** Displays live local time for the phone number's region.
- 📱 **Responsive Design:** Clean, user-friendly interface that works seamlessly on desktop and mobile devices.

## 🛠️ Tech Stack

- **Frontend Framework:** [React](https://react.dev/) (built with [Vite](https://vitejs.dev/))
- **APIs Used:**
  - [Veriphone API](https://veriphone.io/) (Validation & Carrier data)
  - [REST Countries API](https://restcountries.com/) (Timezone & Country data)

## 📁 Project Structure

```text
phone-number-lookup/
├── src/
│   ├── components/
│   │   ├── LiveClock/        # Component for displaying timezone clocks
│   │   └── footer/           # Application footer component
│   │
│   ├── services/
│   │   └── phoneService.js   # API integration for validation and timezones
│   │
│   ├── App.jsx               # Main application component
│   ├── App.css               # Application styles
│   ├── index.css             # Global styles
│   └── main.jsx              # Entry point
│
├── index.html                # Main HTML entry point
└── vite.config.js            # Vite configuration
```

## 🚀 Getting Started

### 📦 Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS recommended)
- `npm` or `yarn`

### 📥 Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   ```

2. **Navigate to the project directory:**

   ```bash
   cd phone-number-lookup
   ```

3. **Install dependencies:**

   ```bash
   npm install
   ```

4. **Environment Variables Setup:**
   Create a `.env` file in the root directory and add your Veriphone API key:
   ```env
   VITE_VERIPHONE_API_KEY=your_veriphone_api_key_here
   ```
5. **Start the development server:**

   ```bash
   npm run dev
   ```

6. **Access the application:** Open your browser and navigate to `http://localhost:3000`.

---

<p align="center">
  <i>Made with ❤️ using React + Vite ⚡</i>
</p>
