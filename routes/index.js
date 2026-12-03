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
    res.render('comments', { title: 'Customer Comments' });
});

module.exports = router;