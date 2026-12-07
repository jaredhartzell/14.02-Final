// Retrieve the comment form elements
var commentForm = document.getElementById('comment-form');
var commentInput = document.getElementById('comment');
var characterCount = document.getElementById('character-count');
var submitButton = document.getElementById('submit-button');

// Update the character counter as the customer types
commentInput.addEventListener('input', function()
{
    var currentLength = commentInput.value.length;
    var maxLength = commentInput.maxLength;

    // Display the updated character count
    characterCount.textContent = currentLength + ' / ' + maxLength + ' characters';
});

// Handle customer comment submissions
commentForm.addEventListener('submit', function(event)
{
    // Prevent the browser's default form submission
    event.preventDefault();

    // Prevent duplicate submissions
    if (submitButton.disabled)
    {
        return;
    }

    // Retrieve the form feedback element
    var formMessage = document.getElementById('form-message');

    // Clear any previous feedback
    formMessage.textContent = '';
    formMessage.className = '';

    // Disable the submission button
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';

    // Collect the submitted form data
    var formData = new URLSearchParams(new FormData(commentForm));

    // Send the comment to the server
    fetch('/comments',
    {
        method: 'POST',
        body: formData
    })
    .then(function(response)
    {
        // Check whether the server returned a successful response
        if (!response.ok)
        {
            throw new Error('Server response was unsuccessful.');
        }

        // Navigate to the updated comments page
        window.location.href = response.url;
    })
    .catch(function(error)
    {
        // Display friendly error feedback
        formMessage.textContent = 'Unable to connect to the server. Please check your connection and try again.';
        formMessage.className = 'error';

        // Restore the submission button
        submitButton.disabled = false;
        submitButton.textContent = 'Submit Comment';

        // Log the error for debugging
        console.error('Comment submission error:', error);
    });
});

// Restore the button when returning through browser history
window.addEventListener('pageshow', function()
{
    submitButton.disabled = false;
    submitButton.textContent = 'Submit Comment';

    // Synchronize the character counter with the current input
    characterCount.textContent = commentInput.value.length + ' / ' + commentInput.maxLength + ' characters';
});