// API endpoint
const API_URL = 'https://jsonplaceholder.typicode.com/users';

// DOM elements
const userContainer = document.getElementById('userContainer');
const reloadBtn = document.getElementById('reloadBtn');
const loadingIndicator = document.getElementById('loadingIndicator');
const errorMessage = document.getElementById('errorMessage');

// Function to fetch users from API
async function fetchUsers() {
    try {
        // Show loading state
        showLoading();
        clearError();
        
        // Fetch data from API
        const response = await fetch(API_URL);
        
        // Check if response is ok
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Parse JSON data
        const users = await response.json();
        
        // Display users
        displayUsers(users);
        
    } catch (error) {
        // Handle errors
        showError(error.message);
        console.error('Error fetching users:', error);
    } finally {
        // Hide loading state
        hideLoading();
    }
}

// Function to display users
function displayUsers(users) {
    // Clear previous content
    userContainer.innerHTML = '';
    
    // Check if no users
    if (!users || users.length === 0) {
        userContainer.innerHTML = '<p>No users found.</p>';
        return;
    }
    
    // Create user cards
    users.forEach(user => {
        const userCard = createUserCard(user);
        userContainer.appendChild(userCard);
    });
}

// Function to create a user card
function createUserCard(user) {
    const card = document.createElement('div');
    card.className = 'user-card';
    
    // Format address
    const address = user.address;
    const addressString = `${address.street}, ${address.suite}, ${address.city}, ${address.zipcode}`;
    
    card.innerHTML = `
        <div class="user-name">${user.name}</div>
        <div class="user-email">📧 ${user.email}</div>
        <div class="user-address">
            <strong>Address:</strong>
            ${addressString}
        </div>
    `;
    
    return card;
}

// Loading state functions
function showLoading() {
    loadingIndicator.classList.remove('hidden');
    reloadBtn.disabled = true;
    userContainer.innerHTML = '';
}

function hideLoading() {
    loadingIndicator.classList.add('hidden');
    reloadBtn.disabled = false;
}

// Error handling functions
function showError(message) {
    errorMessage.textContent = `Error: ${message}`;
    errorMessage.classList.remove('hidden');
}

function clearError() {
    errorMessage.classList.add('hidden');
}

// Check internet connection
function checkInternetConnection() {
    if (!navigator.onLine) {
        showError('No internet connection. Please check your network and try again.');
        return false;
    }
    return true;
}

// Enhanced fetch function with internet check
async function fetchUsersWithCheck() {
    if (!checkInternetConnection()) {
        return;
    }
    await fetchUsers();
}

// Event listeners
document.addEventListener('DOMContentLoaded', fetchUsersWithCheck);
window.addEventListener('online', fetchUsersWithCheck);
window.addEventListener('offline', () => {
    showError('Internet connection lost. Please reconnect and try again.');
});

// Add keyboard shortcut for reload (Ctrl+R or F5)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey && e.key === 'r') || e.key === 'F5') {
        e.preventDefault();
        fetchUsersWithCheck();
    }
});
