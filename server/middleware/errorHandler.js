// Error Handling Middleware
// Centralizes error responses across the application

const errorHandler = (error, req, res, next) => {
    console.error('Error:', error);

    // MySQL specific errors
    if (error.code && error.code.startsWith('ER_')) {
        return res.status(400).json({
            success: false,
            message: 'Database error occurred',
            error: process.env.NODE_ENV === 'development' ? error.message : 'An error occurred'
        });
    }

    // Default error response
    res.status(error.status || 500).json({
        success: false,
        message: error.message || 'Internal server error'
    });
};

// Not Found Handler
const notFoundHandler = (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
};

module.exports = {
    errorHandler,
    notFoundHandler
};
