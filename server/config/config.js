// Server Configuration
// Environment-based configuration for the application

const config = {
    development: {
        port: process.env.PORT || 5000,
        host: process.env.HOST || 'localhost',
        env: 'development',
        corsOrigin: 'http://localhost:5000'
    },
    production: {
        port: process.env.PORT || 3000,
        host: '0.0.0.0',
        env: 'production',
        corsOrigin: process.env.CORS_ORIGIN || 'http://localhost'
    }
};

const currentEnv = process.env.NODE_ENV || 'development';
module.exports = config[currentEnv];
