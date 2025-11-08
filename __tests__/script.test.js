// Import the core functions from script.js (which uses module.exports)
const { createPost, deletePost, getPosts } = require('../script');

// Helper function to reset the initial state before each test
function resetPosts() {
    // This is an imperfect but pragmatic solution for testing simple JS modules.
    // We'll delete all posts before running tests that rely on a clean state.
    const currentPosts = getPosts();
    currentPosts.forEach(post => deletePost(post.id));
}

// Mock the displayPosts function which is only needed for the browser DOM rendering
// This prevents Jest from throwing errors when it tries to access document.getElementById
global.displayPosts = jest.fn(); 
global.document = {
    getElementById: jest.fn(() => ({
        value: '',
        innerHTML: ''
    }))
};
global.console.error = jest.fn(); // Mock console.error to prevent test pollution

describe('Blog Post Management Logic (Version 2)', () => {

    beforeEach(() => {
        // Reset the environment before each test
        // By calling resetPosts, we ensure our tests start from a known state (empty array).
        resetPosts();
        // Since the actual 'posts' array is re-initialized by the script when loaded, 
        // we'll run a few dummy initial posts here to test dynamic creation.
        createPost("Initial 1", "Content 1");
        createPost("Initial 2", "Content 2");
        
        // Clear mocks after setup
        global.displayPosts.mockClear();
        global.console.error.mockClear();
    });

    // --- TEST 1: Creation Test ---
    test('should create a new post and prepend it to the list', () => {
        const initialLength = getPosts().length;
        const success = createPost('Test Post Title', 'Test Post Content');
        const posts = getPosts();
        
        expect(success).toBe(true);
        expect(posts.length).toBe(initialLength + 1);
        
        // Check if the new post is at the front (index 0)
        expect(posts[0].title).toBe('Test Post Title');
        expect(posts[0].content).toBe('Test Post Content');
        
        // Ensure the display function was called to update the UI
        expect(global.displayPosts).toHaveBeenCalledTimes(1);
    });

    // --- TEST 2: Creation Validation Test ---
    test('should fail to create a post if title or content is empty', () => {
        const initialLength = getPosts().length;
        
        // Test case 1: Empty title
        expect(createPost('', 'Valid Content')).toBe(false);
        
        // Test case 2: Empty content
        expect(createPost('Valid Title', '')).toBe(false);
        
        // Test case 3: Both empty
        expect(createPost('', '')).toBe(false);
        
        // Check that no posts were added
        expect(getPosts().length).toBe(initialLength);
        
        // Check that display was not called
        expect(global.displayPosts).not.toHaveBeenCalled();
        
        // Check if error messages were logged
        expect(global.console.error).toHaveBeenCalledTimes(3); 
    });
    
    // --- TEST 3: Deletion Test ---
    test('should delete a post by its ID', () => {
        const posts = getPosts();
        const postToDelete = posts[0]; // Get the newest initial post
        const initialLength = posts.length;
        
        // Delete the post
        const success = deletePost(postToDelete.id);
        
        expect(success).toBe(true);
        expect(getPosts().length).toBe(initialLength - 1);
        
        // Verify the post is actually gone
        const isPostGone = getPosts().some(post => post.id === postToDelete.id);
        expect(isPostGone).toBe(false);
        
        // Ensure the display function was called
        expect(global.displayPosts).toHaveBeenCalledTimes(1);
    });

    // --- TEST 4: Deletion Failure Test ---
    test('should return false when deleting a non-existent post ID', () => {
        const initialLength = getPosts().length;
        const nonExistentId = 999;
        
        const success = deletePost(nonExistentId);
        
        expect(success).toBe(false);
        
        // Ensure no posts were deleted
        expect(getPosts().length).toBe(initialLength);
        
        // Ensure the display function was NOT called
        expect(global.displayPosts).not.toHaveBeenCalled();
    });
});