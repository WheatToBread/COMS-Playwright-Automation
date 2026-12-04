const testUsers = {
  resident: {
    email: process.env.RESIDENT_EMAIL,
    password: process.env.RESIDENT_PASSWORD
  },

  admin: {
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD
  },

  lgu: {
    email: process.env.LGU_EMAIL,
    password: process.env.LGU_PASSWORD
  }
};

module.exports = { testUsers };