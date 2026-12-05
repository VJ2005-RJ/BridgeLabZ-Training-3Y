# Student Result Management System

A beginner-friendly React application matching the supplied project guide. It supports adding, viewing, editing and deleting student records with JSON Server as the backend.

## Requirements
- Node.js and npm

## Setup

1. Open this folder in VS Code or a terminal.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the JSON Server backend in one terminal:

   ```bash
   npm run server
   ```

   The API runs at `http://localhost:5000/students`.

4. Start the React app in a second terminal:

   ```bash
   npm start
   ```

   Open `http://localhost:3000` in your browser.

## Project structure

```text
student-result-app/
├── db.json
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── StudentList.jsx
│   │   ├── StudentForm.jsx
│   │   └── StudentDetails.jsx
│   ├── services/
│   │   └── studentService.js
│   ├── App.jsx
│   ├── index.js
│   └── styles.css
├── package.json
└── README.md
```

## Guide requirements covered
- React components and `useState` for state management.
- JSON Server database in `db.json`.
- Fetch API methods: GET, POST, PUT and DELETE.
- Manual **Load Students** button; no `useEffect` is used.
- Add/Edit form, student list, delete action and read-only details screen.
- Optional improvements: responsive styling, form validation and confirmation before deletion.

After a create, update or delete operation, the app displays an alert. Click **Load Students** to fetch the refreshed records, as required by the guide.
