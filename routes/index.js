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

module.exports = router;