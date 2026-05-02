const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory database (replace with actual database in production)
let customers = [];
let interactions = [];
let deals = [];

// Customer routes
app.get('/api/customers', (req, res) => {
  res.json(customers);
});

app.get('/api/customers/:id', (req, res) => {
  const customer = customers.find(c => c.id === req.params.id);
  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  res.json(customer);
});

app.post('/api/customers', (req, res) => {
  const newCustomer = {
    id: uuidv4(),
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    company: req.body.company,
    status: req.body.status || 'lead',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  customers.push(newCustomer);
  res.status(201).json(newCustomer);
});

app.put('/api/customers/:id', (req, res) => {
  const customerIndex = customers.findIndex(c => c.id === req.params.id);
  if (customerIndex === -1) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  customers[customerIndex] = {
    ...customers[customerIndex],
    ...req.body,
    updatedAt: new Date().toISOString()
  };
  
  res.json(customers[customerIndex]);
});

app.delete('/api/customers/:id', (req, res) => {
  const customerIndex = customers.findIndex(c => c.id === req.params.id);
  if (customerIndex === -1) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  customers.splice(customerIndex, 1);
  res.status(204).send();
});

// Interaction routes
app.get('/api/interactions', (req, res) => {
  res.json(interactions);
});

app.post('/api/interactions', (req, res) => {
  const newInteraction = {
    id: uuidv4(),
    customerId: req.body.customerId,
    type: req.body.type, // call, email, meeting, note
    description: req.body.description,
    date: req.body.date || new Date().toISOString(),
    createdAt: new Date().toISOString()
  };
  interactions.push(newInteraction);
  res.status(201).json(newInteraction);
});

// Deal routes
app.get('/api/deals', (req, res) => {
  res.json(deals);
});

app.post('/api/deals', (req, res) => {
  const newDeal = {
    id: uuidv4(),
    customerId: req.body.customerId,
    title: req.body.title,
    value: req.body.value,
    stage: req.body.stage || 'prospecting', // prospecting, qualification, proposal, negotiation, closed
    probability: req.body.probability || 10,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  deals.push(newDeal);
  res.status(201).json(newDeal);
});

app.put('/api/deals/:id', (req, res) => {
  const dealIndex = deals.findIndex(d => d.id === req.params.id);
  if (dealIndex === -1) {
    return res.status(404).json({ error: 'Deal not found' });
  }
  
  deals[dealIndex] = {
    ...deals[dealIndex],
    ...req.body,
    updatedAt: new Date().toISOString()
  };
  
  res.json(deals[dealIndex]);
});

// Dashboard stats
app.get('/api/dashboard', (req, res) => {
  const stats = {
    totalCustomers: customers.length,
    totalDeals: deals.length,
    totalValue: deals.reduce((sum, deal) => sum + (deal.value || 0), 0),
    dealsByStage: {
      prospecting: deals.filter(d => d.stage === 'prospecting').length,
      qualification: deals.filter(d => d.stage === 'qualification').length,
      proposal: deals.filter(d => d.stage === 'proposal').length,
      negotiation: deals.filter(d => d.stage === 'negotiation').length,
      closed: deals.filter(d => d.stage === 'closed').length
    }
  };
  res.json(stats);
});

// Start server
app.listen(PORT, () => {
  console.log(`CRM System running on http://localhost:${PORT}`);
});
