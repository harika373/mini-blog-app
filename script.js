// Hardcoded array of blog posts for Version 1
const hardcodedPosts = [
    { id: 1, title: 'My First Post', content: 'This is the *hardcoded* content of my first post, written in Markdown!', author: 'Dev' },
    { id: 2, title: 'Welcome to the Blog', content: 'This post confirms Version 1 is working correctly.', author: 'Dev' }
];

// Function to render the posts to the DOM
function displayPosts(posts) {
    const postsContainer = document.getElementById('posts-container');
    postsContainer.innerHTML = ''; // Clear previous content

    posts.forEach(post => {
        const postElement = document.createElement('article');
        postElement.classList.add('blog-post');
        
        // Simple rendering, acknowledging Markdown but not parsing it yet.
        postElement.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <small>By: ${post.author} (Post ID: ${post.id})</small>
        `;
        
        postsContainer.appendChild(postElement);
    });
}

// Execute the function when the script loads
displayPosts(hardcodedPosts);