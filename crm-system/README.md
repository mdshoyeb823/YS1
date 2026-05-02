# CRM System

A modern Customer Relationship Management (CRM) system built with Node.js and vanilla JavaScript.

## Features

- **Customer Management**: Add, view, update, and delete customer records
- **Deal Tracking**: Manage sales deals through different stages (prospecting, qualification, proposal, negotiation, closed)
- **Interaction Logging**: Record calls, emails, meetings, and notes
- **Dashboard**: Real-time statistics and pipeline overview
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Backend**: Node.js with Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Data Storage**: In-memory storage (can be replaced with a database)

## Installation

1. Navigate to the crm-system directory:
```bash
cd crm-system
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## API Endpoints

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get a specific customer
- `POST /api/customers` - Create a new customer
- `PUT /api/customers/:id` - Update a customer
- `DELETE /api/customers/:id` - Delete a customer

### Deals
- `GET /api/deals` - Get all deals
- `POST /api/deals` - Create a new deal
- `PUT /api/deals/:id` - Update a deal

### Interactions
- `GET /api/interactions` - Get all interactions
- `POST /api/interactions` - Create a new interaction

### Dashboard
- `GET /api/dashboard` - Get dashboard statistics

## Usage

1. **Add Customers**: Use the Customers tab to add new customer records with name, email, phone, company, and status.

2. **Track Deals**: Use the Deals tab to create and manage sales opportunities through different stages.

3. **Log Interactions**: Use the Interactions tab to record all communications with customers.

4. **Monitor Performance**: The dashboard shows real-time statistics including total customers, deals, pipeline value, and closed deals.

## Customization

- **Database**: Replace the in-memory storage with a database like MongoDB, PostgreSQL, or MySQL
- **Authentication**: Add user authentication and authorization
- **Advanced Features**: Add reporting, email integration, task management, etc.

## License

MIT
