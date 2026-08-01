// src/utils/fakeAuth.js

// Preset users for testing
const MOCK_USERS = [
  { id: '1', username: 'senior1', password: 'password123', role: 'senior', name: 'Harvey Specter' },
  { id: '2', username: 'junior1', password: 'password123', role: 'junior', name: 'Mike Ross' }
];

export const authenticateUser = (username, password) => {
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = MOCK_USERS.find(
        (u) => u.username === username && u.password === password
      );

      if (user) {
        
        const { password, ...safeUser } = user;
        resolve({ success: true, data: safeUser });
      } else {
        reject({ success: false, message: 'Invalid username or password' });
      }
    }, 1000);
  });
};