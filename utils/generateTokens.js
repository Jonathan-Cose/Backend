const jwt = require('jsonwebtoken');
module.exports = (user) => jwt.sign({ id: user._id }, 'secret', { expiresIn: '1h' }); 