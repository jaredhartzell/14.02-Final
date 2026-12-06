var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) 
{
    res.render('index', { title: 'Home' });
});

/* GET menu page. */
router.get('/menu', function(req, res, next) 
{
    res.render('menu', { title: 'Menu' });
});

/* GET about page. */
router.get('/about', function(req, res, next) 
{
    res.render('about', { title: 'About Us' });
});

/* GET customer comments page. */
router.get('/comments', function(req, res, next)
{
    // Initialize the form feedback message
    var message = '';
    var messageType = '';

    // Determine which feedback message to display
    switch (req.query.status)
    {
        case 'success':
            message = 'Thank you! Your comment was submitted successfully.';
            messageType = 'success';
            break;

        case 'empty':
            message = 'Please complete both fields.';
            messageType = 'error';
            break;

        case 'invalid':
            message = 'Please enter a valid name and comment.';
            messageType = 'error';
            break;

        case 'length':
            message = 'Your name or comment exceeds the maximum length.';
            messageType = 'error';
            break;

        case 'error':
            message = 'Unable to submit your comment due to an error.';
            messageType = 'error';
            break;
    }

    // Retrieve the 10 most recent customer comments
    var sql = 'SELECT * FROM comments ORDER BY created_at DESC, id DESC LIMIT 10';

    // Execute the database query
    req.db.query(sql, function(err, results)
    {
        // Handle database query errors
        if (err)
        {
            console.error('Error retrieving comments:', err);

            return res.status(503).render('comments',
            {
                title: 'Customer Comments',
                comments: [],
                message: 'Comments are temporarily unavailable. Please try again later.',
                messageType: 'error',
                databaseError: true
            });
        }

        // Render the comments page with records and feedback
        res.render('comments',
        {
            title: 'Customer Comments',
            comments: results,
            message: message,
            messageType: messageType,
            databaseError: false
        });
    });
});

/* POST customer comment. */
router.post('/comments', function(req, res, next)
{
    // Retrieve the submitted form data
    var name = req.body && req.body.name;
    var comment = req.body && req.body.comment;

    // Verify that both inputs are strings
    if (typeof name !== 'string' || typeof comment !== 'string')
    {
        return res.redirect('/comments?status=invalid#comment-form');
    }

    // Remove leading and trailing whitespace
    name = name.trim();
    comment = comment.trim();

    // Verify that neither field is empty
    if (name.length === 0 || comment.length === 0)
    {
        return res.redirect('/comments?status=empty#comment-form');
    }

    // Verify that neither field exceeds its maximum length
    if (name.length > 100 || comment.length > 1000)
    {
        return res.redirect('/comments?status=length#comment-form');
    }

    // Prepare a parameterized SQL query
    var sql = 'INSERT INTO comments (name, comment) VALUES (?, ?)';

    // Insert the customer comment into the database
    req.db.query(sql, [name, comment], function(err, results)
    {
        // Handle database insertion errors
        if (err)
        {
            console.error('Error submitting comment:', err);

            return res.redirect('/comments?status=error#comment-form');
        }

        // Redirect with a successful submission message
        res.redirect('/comments?status=success#comment-form');
    });
});

module.exports = router;