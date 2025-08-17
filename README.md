# EduManage - Student Management System

## Overview

EduManage is a web-based Student Management System designed to simplify student data management. It allows users to add, edit, delete, sort, filter, and search student records with an intuitive interface. The application features a responsive design, dark/light mode toggle, and enhanced visual effects for a modern user experience.

## Features

- Add new students with name, email, and grade.
- Edit existing student records.
- Delete individual or multiple selected students.
- Sort students by name or grade.
- Filter students by grade.
- Search students by name.
- Toggle between light and dark modes.
- Responsive design for mobile and desktop.
- Animated transitions and hover effects.

## Prerequisites

- A modern web browser (Chrome, Firefox, Edge, etc.).
- No server required; runs locally in the browser.

## Installation

1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/shannaseem/edumanage.git
   ```
2. Navigate to the project directory:
   ```bash
   cd edumanage
   ```
3. Open `dashboard.html` in a web browser to start the application.

## Usage

1. **Add a Student**: Enter a name, email, and optional grade (1-12), then click "Add Student".
2. **Edit a Student**: Click "Edit" in a student row to modify their details, then save changes.
3. **Delete a Student**: Click "Delete" for an individual student or select multiple rows with checkboxes and click "Delete Selected".
4. **Sort**: Click "Sort by Name" or "Sort by Grade" to reorder the table.
5. **Filter**: Use the grade dropdown to filter students by grade or view all.
6. **Search**: Type a name in the search field to filter the table.
7. **Toggle Mode**: Click the mode toggle button (shows "Dark Mode" in light mode, "Light Mode" in dark mode) to switch themes. The preference is saved in `localStorage`.

## File Structure

- `dashboard.html`: Main HTML structure with forms, table, and modal.
- `main.js`: JavaScript logic for adding, editing, deleting, sorting, filtering, searching, and mode toggling.
- `style.css`: CSS for styling, animations, responsive design, and dark/light mode.

## Contributing

1. Fork the repository.
2. Create a new branch for your feature or bug fix:
   ```bash
   git checkout -b feature-name
   ```
3. Commit your changes:
   ```bash
   git commit -m "Description of changes"
   ```
4. Push to the branch:
   ```bash
   git push origin feature-name
   ```
5. Open a pull request with a clear description of your changes.
6. Suggestions for new features or bug reports are welcome via GitHub Issues.

## Author

- **Name**: [Shan Naseem]
- **GitHub**: [https://github.com/Shannaseem]
- **Contact**: [shannaseem06@gmail.com]

## Acknowledgments

- Built with HTML, CSS, and JavaScript.
- Uses the "Poppins" font family for typography.
- Inspired by modern web design principles.
