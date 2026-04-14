const Customer = require('../models/Customer');

// @desc    Get all customers
// @route   GET /api/customers
// @access  Private
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({ assignedTo: req.user._id }).sort('-createdAt');
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single customer
// @route   GET /api/customers/:id
// @access  Private
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (customer) {
      if (customer.assignedTo.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
        res.status(401);
        throw new Error('Not authorized to access this customer');
      }
      res.json(customer);
    } else {
      res.status(404);
      throw new Error('Customer not found');
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a customer
// @route   POST /api/customers
// @access  Private
exports.createCustomer = async (req, res) => {
  try {
    const { name, email, phone, company, address, tags, notes } = req.body;

    const customer = new Customer({
      name,
      email,
      phone,
      company,
      address,
      tags,
      notes,
      assignedTo: req.user._id
    });

    const createdCustomer = await customer.save();
    res.status(201).json(createdCustomer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update customer
// @route   PUT /api/customers/:id
// @access  Private
exports.updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (customer) {
      if (customer.assignedTo.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
        res.status(401);
        throw new Error('Not authorized to update this customer');
      }

      customer.name = req.body.name || customer.name;
      customer.email = req.body.email || customer.email;
      customer.phone = req.body.phone || customer.phone;
      customer.company = req.body.company || customer.company;
      customer.address = req.body.address || customer.address;
      customer.tags = req.body.tags || customer.tags;
      customer.notes = req.body.notes || customer.notes;

      const updatedCustomer = await customer.save();
      res.json(updatedCustomer);
    } else {
      res.status(404);
      throw new Error('Customer not found');
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete customerr
// @route   DELETE /api/customers/:id
// @access  Private
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (customer) {
      if (customer.assignedTo.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
        res.status(401);
        throw new Error('Not authorized to delete this customer');
      }

      await customer.deleteOne();
      res.json({ message: 'Customer removed' });
    } else {
      res.status(404);
      throw new Error('Customer not found');
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
