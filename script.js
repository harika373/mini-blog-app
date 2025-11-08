// Dynamic post storage for Version 2. Start with initial posts.
let posts = [
    { id: 1, title: 'My First Dynamic Post', content: 'This is the *initial* hardcoded post.', author: 'Dev' },
    { id: 2, title: 'Welcome to the Dynamic Blog', content: 'You can now create and delete posts dynamically!', author: 'Dev' }
];
let nextId = 3; // Starting ID for new posts

// --- CORE POST MANAGEMENT LOGIC (Exported for Testing) ---

/**
 * Returns the current array of posts.
 * @returns {Array} The posts array.
 */
function getPosts() {
    return posts;
}

/**
 * Creates a new post and adds it to the posts array.
 * @param {string} title - The title of the new post.
 * @param {string} content - The content of the new post.
 * @returns {boolean} True if post was created, false otherwise.
 */
function createPost(title, content) {
    // Basic validation
    if (!title || !content || title.trim() === '' || content.trim() === '') {
        console.error("Title and content cannot be empty.");
        return false;
    }
    
    const newPost = { 
        id: nextId++, 
        title: title.trim(), 
        content: content.trim(), 
        author: 'User' // New posts are marked as 'User'
    };
    posts.unshift(newPost); // Add to the beginning (latest posts first)
    
    // Re-render the display
    displayPosts(posts);
    return true;
}

/**
 * Deletes a post based on its unique ID.
 * @param {number} id - The ID of the post to delete.
 * @returns {boolean} True if post was deleted, false otherwise.
 */
function deletePost(id) {
    const postId = Number(id); 
    const initialLength = posts.length;

    // Filter out the post with the matching ID
    posts = posts.filter(post => post.id !== postId);
    
    // Re-render the display only if a post was actually deleted
    if (posts.length !== initialLength) {
        displayPosts(posts);
        return true;
    }
    return false;
}

// --- UI INTERACTION LOGIC ---

/**
 * Function triggered by the 'Publish Post' button to handle UI interaction.
 */
function handleCreatePost() {
    const titleInput = document.getElementById('post-title');
    const contentInput = document.getElementById('post-content');
    
    // Call the core logic function
    if (createPost(titleInput.value, contentInput.value)) {
        // Clear the form fields after successful creation
        titleInput.value = '';
        contentInput.value = '';
    }
}

/**
 * Renders the list of posts to the DOM.
 * @param {Array} postsToDisplay - The array of post objects to render.
 */
function displayPosts(postsToDisplay) {
    const postsContainer = document.getElementById('posts-container');
    postsContainer.innerHTML = ''; // Clear previous content

    postsToDisplay.forEach(post => {
        const postElement = document.createElement('article');
        postElement.classList.add('blog-post');
        
        // Add a delete button linked to the deletePost function
        postElement.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <small>By: ${post.author} (Post ID: ${post.id})</small>
            <!-- The delete button calls the global deletePost function -->
            <button onclick="deletePost(${post.id})" class="delete-button">Delete</button>
        `;
        
        postsContainer.appendChild(postElement);
    });
}

// Initial display when the script loads, but only in a browser environment.
// This prevents Jest from crashing during module load.
if (typeof window !== 'undefined') {
    displayPosts(posts);
}

// Export core logic functions for unit testing (Task 3)
// This syntax is necessary for Jest to run in a Node.js environment
try {
    module.exports = { createPost, deletePost, getPosts }; 
} catch (e) {
    // This catches the error when module.exports is not available (i.e., in the browser)
    // and is intended behavior, so we don't need to log anything.
}