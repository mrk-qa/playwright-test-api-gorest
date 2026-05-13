async function createUser(requestContext, payload) {
  return await requestContext.post('https://gorest.co.in/public/v2/users', {
    data: payload
  });
}

async function getUser(requestContext, userId) {
  return await requestContext.get(`https://gorest.co.in/public/v2/users/${userId}`);
}

async function updateUser(requestContext, userId, payload) {
  return await requestContext.put(`/users/${userId}`, {
    data: payload
  });
}

async function deleteUser(requestContext, userId) {
  return await requestContext.delete(`https://gorest.co.in/public/v2/users/${userId}`);
}

module.exports = {
  createUser,
  getUser,
  updateUser,
  deleteUser
};