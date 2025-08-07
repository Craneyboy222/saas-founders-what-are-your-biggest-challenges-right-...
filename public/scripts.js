/* JavaScript */
/* Include necessary libraries and custom scripts */

// Error handling
window.onerror = function(message, source, lineno, colno, error) {
  console.error('Error occurred: ', message, ' at ', source, ' line: ', lineno);
};

// Example of JWT authentication setup
const loginUser = async (email, password) => {
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });
    if (!response.ok) throw new Error('Login failed');

    const data = await response.json();
    localStorage.setItem('token', data.token);
    console.log('User logged in successfully');
  } catch (error) {
    console.error('Login error: ', error);
  }
};

// Real-time notification setup
const setupNotifications = () => {
  if ('Notification' in window) {
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        new Notification('Welcome to the Enterprise App!');
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', setupNotifications);