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

    // Determine the requested page number
    var page = Number(req.query.page);
    var commentsPerPage = 10;

    // Default to page one if the requested page is invalid
    if (!Number.isSafeInteger(page) || page < 1)
    {
        page = 1;
    }

    // Count the total number of customer comments
    var countSql = 'SELECT COUNT(*) AS total FROM comments';

    req.db.query(countSql, function(err, results)
    {
        // Handle database query errors
        if (err)
        {
            console.error('Error counting comments:', err);

            return res.status(503).render('comments',
            {
                title: 'Customer Comments',
                comments: [],
                message: 'Comments are temporarily unavailable. Please try again later.',
                messageType: 'error',
                databaseError: true
            });
        }

        // Calculate the total number of pages
        var totalComments = results[0].total;
        var totalPages = Math.ceil(totalComments / commentsPerPage);

        // Ensure at least one page exists
        totalPages = Math.max(1, totalPages);

        // Prevent navigation beyond the last available page
        if (page > totalPages)
        {
            page = totalPages;
        }

        // Calculate how many records to skip
        var offset = (page - 1) * commentsPerPage;

        // Retrieve comments for the requested page
        var sql = 'SELECT * FROM comments ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?';

        req.db.query(sql, [commentsPerPage, offset], function(err, results)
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

            // Render the comments page with pagination information
            res.render('comments',
            {
                title: 'Customer Comments',
                comments: results,
                message: message,
                messageType: messageType,
                databaseError: false,
                currentPage: page,
                totalPages: totalPages,
                totalComments: totalComments,
                commentsPerPage: commentsPerPage
            });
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