function generateUser() {
  const timestamp = Date.now();

  return {
    name: `User QA ${timestamp}`,
    email: `user${timestamp}@test.com`,
    gender: 'male',
    status: 'active'
  };
}

module.exports = { generateUser };