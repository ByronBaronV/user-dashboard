// Get references to HTML elements
const loadBtn = document.querySelector("#loadBtn");
const postList = document.querySelector("#postList");
const messageDiv = document.querySelector("#message");

// Function to show messages
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = type;
}

// Function to clear messages
function clearMessage() {
    messageDiv.textContent = "";
    messageDiv.className = "";
}

// Function to fetch and display posts
async function loadPosts() {
    // Show loading message
    showMessage("Loading posts...", "loading");
    postList.innerHTML = "";

    try {
        // Fetch data from API
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
        
        // Check if request was successful
        if (!response.ok) {
            throw new Error("Failed to fetch posts");
        }

        // Convert response to JSON
        const posts = await response.json();

        // Clear loading message
        clearMessage();

        // Display posts
        postList.innerHTML = posts.map(post => `
            <li>
                <strong>${post.title}</strong>
                <p>${post.body}</p>
            </li>
        `).join("");

    } catch (error) {
        // Show error message if something goes wrong
        showMessage("Error loading posts. Please try again.", "error");
        console.error(error);
    }
}

// Add click event listener to button
loadBtn.addEventListener("click", loadPosts);

const searchInput = document.querySelector("#searchInput");
let allPosts = [];

// Modify loadPosts to save all posts
async function loadPosts() {
    showMessage("Loading posts...", "loading");
    postList.innerHTML = "";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=20");
        if (!response.ok) throw new Error("Failed to fetch posts");
        
        allPosts = await response.json();
        clearMessage();
        displayPosts(allPosts);
    } catch (error) {
        showMessage("Error loading posts. Please try again.", "error");
    }
}

// New function to display posts
function displayPosts(posts) {
    postList.innerHTML = posts.map(post => `
        <li>
            <strong>${post.title}</strong>
            <p>${post.body}</p>
        </li>
    `).join("");
}

// Add search functionality
searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = allPosts.filter(post => 
        post.title.toLowerCase().includes(searchTerm)
    );
    displayPosts(filtered);
});