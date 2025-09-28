# City Incidents Test Project

This project is an Angular-based application designed to display and manage city incidents on a map and in a list format. The application provides features like filtering, searching for incidents, detailed incident views, and an interactive map.

---

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Data Source](#data-source)
- [File Structure](#file-structure)
- [Limitations](#limitations)
- [Testing](#testing)
- [Technologies Used](#technologies-used)

---

## Features

- **Incident Management**
  - Display a paginated list of city incidents using Angular Material's data table.
  - View detailed information about specific incidents.
- **Interactive Map**
  - View incidents on an interactive map using Leaflet.
  - Support for mapping-related operations (e.g., filtering incidents by location).
- **Search and Filter**
  - Search through incidents using keywords in title or filters (e.g., by type or date).

---

## Installation

To run this project locally, follow these steps:

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd city-incidents-test-project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   The application will be accessible at `http://localhost:4200`.

---

## Usage

Once the application is running:

- Open a browser and navigate to `http://localhost:4200`.
- Use the **incident list** to view all available incidents with pagination.
- Switch to the **map view** to see incidents displayed on a map.
- Apply **filters** or use the **search bar** to refine results.

---

## Data Source

The incident data used in this project is sourced from a mock JSON file located in `src/assets/incidents_kyiv_uk.json`.

- This file provides static, pre-defined data for demonstration and testing purposes.
- Updating the content of the JSON file will refresh the mock data available in the application.

---

## File Structure

Here is an overview of the most relevant files and directories:
### Key Points:
- `city-incidents-test-project`: Root folder of the project.
  - **`src`**: Contains main application code.
    - **`app`**: The main source folder for Angular components, services, and logic.
      - **`constants`**: Centralized constants (e.g., map configurations).
      - **`core`**: Core application logic.
        - **`interceptors`**: Angular HTTP interceptors (e.g., error handling).
        - **`models`**: Data models (e.g., incident, filters).
        - **`services`**: Reusable services (e.g., incident data, filter logic).
      - **`features`**: Main features and components.
        - **`incidents`**: Incident management (list, details, map, etc.).
        - **`common`**: Shared components (e.g., navigation menu, error pages).
        - **`shared-layout`**: Layout templates for reusable structures.
      - **`pages`**: High-level pages for routing (e.g., Incident Details Page).
      - **`utils`**: Shared utility functions (e.g., filtering, mapping helpers).
      - **`app.component.*`**: Root application component files.
      - **`app.routes.ts`**: Application route definitions.
    - **`assets`**: Static files for the application.
      - **`leaflet`**: Contains marker icons for the map.
      - **`incidents_kyiv_uk.json`**: Mock data source.
  - **`angular.json`**: Angular CLI configuration file.
  - **`package.json`**: Defines npm dependencies and project scripts.
  - **`tsconfig.json`**: Configures TypeScript settings.
  - **`README.md`**: The project overview document you are reading.
---

## Limitations

The following are known limitations of the project:

1. **Static Data**: The application uses mock data (a static JSON file). It does not integrate with a real API backend. This limits scalability as it cannot fetch live or dynamic incident data.
2. **Search and Filters**:
  - Filters are applied only on predefined criteria and not dynamically extensible.
  - Search and filter operations are limited to the dataset loaded from the mock file.
3. **Map Functionality**:
  - There’s no real-time geocoding or reverse geocoding integration.
  - Limited to displaying incidents without additional map-based analytics.

---

## Testing

This project includes unit test cases written with **Jasmine** and uses **Karma** as the test runner. Test files are located alongside the features or services they are testing, with `.spec.ts` extensions.

### Running Tests
To execute tests, run the following command in the terminal:
```bash
ng test
```

### Existing Tests:
1. **Component Tests**:
  - `filters.component.spec.ts`: Tests the functionality of filters.
  - `incident-list.component.spec.ts`: Ensures that data table and pagination work as expected.
2. **Service Tests**:
  - `incidents.service.spec.ts`: Validates data-fetching and interaction logic for incidents.

These tests help ensure code reliability and maintainability across the project.

---

## Technologies Used

This project is built using the following technologies:

- **Angular (18.2.0)**: Core framework for building the application.
- **TypeScript (5.5.2)**: Type-safe JavaScript superset for better development efficiency.
- **Leaflet (1.9.4)**: JavaScript library for creating interactive maps.
- **Angular Material (18.2.14)**: UI components for building data tables, paginators, and more.
- **Jasmine & Karma**: For unit testing and test execution.

---
