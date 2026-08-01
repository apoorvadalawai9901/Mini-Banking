// Customer Controller
// Handles customer management operations

const Customer = require('../models/Customer');

class CustomerController {
    // Get all customers
    static async getAll(req, res, next) {
        try {
            const customers = await Customer.getAll();

            res.status(200).json({
                success: true,
                data: customers
            });

        } catch (error) {
            next(error);
        }
    }

    // Get customer by ID
    static async getById(req, res, next) {
        try {
            const { id } = req.params;

            const customer = await Customer.getById(id);

            if (!customer) {
                return res.status(404).json({
                    success: false,
                    message: 'Customer not found'
                });
            }

            res.status(200).json({
                success: true,
                data: customer
            });

        } catch (error) {
            next(error);
        }
    }

    // Create new customer
    static async create(req, res, next) {
        try {
            const { full_name, mobile, email, address, date_of_birth, gender } = req.body;

            // Validate required fields
            if (!full_name || !mobile || !email || !address) {
                return res.status(400).json({
                    success: false,
                    message: 'Full name, mobile, email, and address are required'
                });
            }

            // Check if email already exists
            const emailExists = await Customer.emailExists(email);
            if (emailExists) {
                return res.status(400).json({
                    success: false,
                    message: 'Email already exists'
                });
            }

            // Check if mobile already exists
            const mobileExists = await Customer.mobileExists(mobile);
            if (mobileExists) {
                return res.status(400).json({
                    success: false,
                    message: 'Mobile number already exists'
                });
            }

            // Create customer
            const customer = await Customer.create({
                full_name,
                mobile,
                email,
                address,
                date_of_birth,
                gender
            });

            res.status(201).json({
                success: true,
                message: 'Customer created successfully',
                data: customer
            });

        } catch (error) {
            next(error);
        }
    }

    // Update customer
    static async update(req, res, next) {
        try {
            const { id } = req.params;
            const { full_name, mobile, email, address, date_of_birth, gender } = req.body;

            // Validate input
            if (!full_name || !mobile || !email || !address) {
                return res.status(400).json({
                    success: false,
                    message: 'Full name, mobile, email, and address are required'
                });
            }

            // Check if customer exists
            const customer = await Customer.getById(id);
            if (!customer) {
                return res.status(404).json({
                    success: false,
                    message: 'Customer not found'
                });
            }

            // Check if email already exists (excluding current customer)
            const emailExists = await Customer.emailExists(email, id);
            if (emailExists) {
                return res.status(400).json({
                    success: false,
                    message: 'Email already exists'
                });
            }

            // Check if mobile already exists (excluding current customer)
            const mobileExists = await Customer.mobileExists(mobile, id);
            if (mobileExists) {
                return res.status(400).json({
                    success: false,
                    message: 'Mobile number already exists'
                });
            }

            // Update customer
            const updatedCustomer = await Customer.update(id, {
                full_name,
                mobile,
                email,
                address,
                date_of_birth,
                gender
            });

            res.status(200).json({
                success: true,
                message: 'Customer updated successfully',
                data: updatedCustomer
            });

        } catch (error) {
            next(error);
        }
    }

    // Delete customer
    static async delete(req, res, next) {
        try {
            const { id } = req.params;

            // Check if customer exists
            const customer = await Customer.getById(id);
            if (!customer) {
                return res.status(404).json({
                    success: false,
                    message: 'Customer not found'
                });
            }

            // Delete customer
            await Customer.delete(id);

            res.status(200).json({
                success: true,
                message: 'Customer deleted successfully'
            });

        } catch (error) {
            next(error);
        }
    }
}

module.exports = CustomerController;
