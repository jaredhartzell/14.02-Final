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

// Prevent duplicate form submissions
commentForm.addEventListener('submit', function(event)
{
    // Prevent another submission if one is already processing
    if (submitButton.disabled)
    {
        event.preventDefault();
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';
});

// Restore the button when returning through browser history
window.addEventListener('pageshow', function()
{
    submitButton.disabled = false;
    submitButton.textContent = 'Submit Comment';

    // Synchronize the character counter with the current input
    characterCount.textContent = commentInput.value.length + ' / ' + commentInput.maxLength + ' characters';
});