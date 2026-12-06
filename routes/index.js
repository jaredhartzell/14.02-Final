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
    // Retrieve the 10 most recent customer comments
    var sql = 'SELECT * FROM comments ORDER BY created_at DESC, id DESC LIMIT 10';

    // Execute the database query
    req.db.query(sql, function(err, results)
    {
        // Handle database query errors
        if (err)
        {
            console.error('Error retrieving comments:', err);
            return next(err);
        }

        // Render the comments page with the retrieved records
        res.render('comments',
        {
            title: 'Customer Comments',
            comments: results
        });
    });
});

/* POST customer comment. */
router.post('/comments', function(req, res, next)
{
    // Retrieve the submitted form data
    var name = req.body.name;
    var comment = req.body.comment;

    // Verify that both inputs are strings
    if (typeof name !== 'string' || typeof comment !== 'string')
    {
        return res.status(400).send('Invalid comment submission.');
    }

    // Remove leading and trailing whitespace
    name = name.trim();
    comment = comment.trim();

    // Verify that neither field is empty
    if (name.length === 0 || comment.length === 0)
    {
        return res.status(400).send('Both fields are required.');
    }

    // Verify that neither field exceeds its maximum length
    if (name.length > 100 || comment.length > 1000)
    {
        return res.status(400).send('Name or comment exceeds maximum length.');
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
            return next(err);
        }

        // Redirect to the updated customer comments page
        res.redirect('/comments');
    });
});

module.exports = router;