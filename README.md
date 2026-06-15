# Employee Management System

A complete Angular application for managing employee records with CRUD operations.

## Features

- **Main Page**: Landing page with navigation links
- **Employee List**: View all employees with filter functionality
- **Add Employee**: Create new employee records with validation
- **Edit Employee**: Update existing employee information
- **Delete Employee**: Remove employees from the system
- **Employee Details**: View detailed information about a specific employee

## Technical Stack

- **Frontend Framework**: Angular 17
- **Data Storage**: Angular In-Memory Web API
- **Forms**: Template-driven forms with validation
- **Routing**: Angular Router

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (`npm install -g @angular/cli`)

## Installation

1. Navigate to the project directory:
   ```bash
   cd "c:\Users\KA20585509\Pictures\OneDrive - Wipro\Documents\AI WITH PYTHON"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

1. Start the development server:
   ```bash
   ng serve
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:4200/
   ```

   The application will automatically reload when you make changes to the source code.

## Application Structure

```
src/
├── app/
│   ├── components/
│   │   ├── home/
│   │   ├── employee-list/
│   │   ├── add-employee/
│   │   ├── edit-employee/
│   │   └── employee-details/
│   ├── models/
│   │   └── employee.model.ts
│   ├── services/
│   │   ├── employee.service.ts
│   │   └── in-memory-data.service.ts
│   ├── data/
│   │   └── mock-employees.ts
│   ├── app.component.ts
│   ├── app.module.ts
│   └── app-routing.module.ts
├── assets/
├── styles.css
├── index.html
└── main.ts
```

## Validation Rules

### Employee Name
- Minimum 3 characters
- Maximum 30 characters
- Alphabets only

### Location
- Selected from dropdown (Bangalore, Chennai, Pune, Hyderabad)
- Minimum 3 characters

### Email
- Valid email format
- Maximum 30 characters

### Mobile
- Exactly 10 digits
- Numbers only

## Initial Data

The application comes pre-loaded with 3 employees:

1. **Ram** - Bangalore - ram@mail.com - 9867512345
2. **Raj** - Chennai - raj@mail.com - 7867534521
3. **Vinay** - Pune - vinay@mail.com - 9975287450

## Key Features

### Filter Functionality
- Filter employees by the first letter of their name
- Case-insensitive filtering
- Real-time updates

### Form Validation
- All forms include real-time validation
- Submit/Update buttons disabled until all validations pass
- Clear error messages displayed for invalid inputs

### Employee Count
- Displays the total number of employees shown (after filtering)

## Building for Production

To build the project for production:

```bash
ng build --prod
```

The build artifacts will be stored in the `dist/` directory.

## Testing

To run unit tests:

```bash
ng test
```

## URL Routes

- `/` - Main/Home page
- `/employees` - Employee list page
- `/addEmployee` - Add new employee
- `/editEmployee/:id` - Edit specific employee
- `/employee/:id` - View employee details

## HTML Element IDs (for automated testing)

### Employee List Page
- Filter input: `id="filter"`
- Employee count: `id="count"`
- Employee data: `id="name{id}"`, `id="loc{id}"`, `id="email{id}"`, `id="mob{id}"`

### Add/Edit Employee Forms
- Name input: `id="name"`
- Location dropdown: `id="location"`
- Email input: `id="email"`
- Mobile input: `id="mobile"`
- Submit button: `id="add"` (Add) or `id="update"` (Edit)

### Employee Details
- ID: `id="id"`
- Name: `id="name"`
- Location: `id="location"`
- Email: `id="email"`
- Mobile: `id="mobile"`
- Back button: `id="back"`

## Notes

- Port and context root are not hardcoded in the application
- All third-party libraries are installed locally via npm
- The application uses Angular's in-memory web API for data persistence during the session
- Data is reset when the application is reloaded
