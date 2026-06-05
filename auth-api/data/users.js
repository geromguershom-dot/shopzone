const bcrypt = require('bcryptjs');

// Un admin par défaut pour tester
const users = [
  {
    id: 1,
    name: 'Admin',
    email: 'admin@shopzone.com',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin',
  },
];

module.exports = users;
