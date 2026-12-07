# Downtown Donuts

**CS208 Final Project – Full-Stack Web Development**  
Author: Jared Hartzell

## Project Overview

Downtown Donuts is a full-stack website prototype for a family-owned donut and coffee shop established in 1992. The website provides a modern and responsive design that follows the client's provided brand guidelines.

This website includes four primary pages:

- **Home:** Introduces the business, highlights featured products and provides links to online ordering services.
- **Menu:** Displays the provided food and beverage menu as an embedded PDF.
- **About Us:** Introduces the company's history, values, location and operating hours.
- **Customer Comments:** Allows customers to submit and view comments stored in a MariaDB database.

This project was built using Pug, JavaScript, CSS, Node.js, Express and MariaDB.

## Setup Instructions

### 1. Create a GitHub Codespace

GitHub Codespaces is the recommended environment for running this project.

1. Navigate to the [Downtown Donuts GitHub repository](https://github.com/jaredhartzell/14.02-Final).
2. Click the green **Code** button.
3. Select the **Codespaces** tab.
4. Click **Create codespace on master**.
5. Once the environment has loaded, open the integrated terminal.

Note: Node.js, npm, and Git are typically preinstalled in the Codespaces development environment.

### 2. Install Project Dependencies

From the project directory, run:

```bash
npm install
```

This installs the required project dependencies, including Express, Pug, mysql2, http-errors, and nodemon.

### 3. Install and Start MariaDB

If MariaDB is not already installed, run the provided installation script:

```bash
bash setup_scripts/install_db.sh
```

If MariaDB is already installed, start the service:

```bash
sudo service mariadb start
```

### 4. Configure the Database Connection

The database connection settings are located in `bin/db.js`.

The application is configured with the following default development database settings:

| Setting | Value |
|---|---|
| Host | localhost |
| Username | root |
| Password | 12345 |
| Database | cs208demo |

If MariaDB has been newly installed and the root password has not been configured, log into MariaDB using:

```bash
sudo mariadb
```

Set the root password to match the application's development configuration:

```sql
ALTER USER 'root'@'localhost' IDENTIFIED BY '12345';
EXIT;
```

If you're using different database credentials, update the connection settings in `bin/db.js` accordingly.


### 5. Initialize the Database

From the project directory, log into MariaDB:

```bash
mysql -u root -p
```

Enter the configured database password when prompted.

Execute the provided SQL setup script from the MariaDB prompt:

```sql
SOURCE setup_scripts/create_comments_table.sql;
```

Verify that the comments table was created:

```sql
USE cs208demo;
SHOW TABLES;
EXIT;
```

The SQL script creates the required database and comments table if they do not already exist.

### 6. Start the Application

From the project directory, run:

```bash
npm start
```

This starts the Express web server using nodemon on port 3000.

### 7. Open the Website

GitHub Codespaces should automatically detect and forward port 3000.

Click **Open in Browser** when the port forwarding notification appears.

Alternatively:

1. Open the **Ports** tab in the Codespaces environment.
2. Locate port 3000.
3. Click the forwarded address or the **Open in Browser** icon.

The Downtown Donuts website should now be accessible, including the full-stack customer comments system.

## Alternative Setup: Local Development

The project can also be run locally using Ubuntu or Windows Subsystem for Linux (WSL).

### 1. Prerequisites

The following software is required for local development:

- Node.js
- npm
- Git
- MariaDB
- Ubuntu or Windows Subsystem for Linux (WSL) for the provided database installation script

### 2. Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/jaredhartzell/14.02-Final.git
cd 14.02-Final
```

### 3. Install and Configure the Application

Follow Steps 2 through 6 from the GitHub Codespaces setup instructions above to install the project dependencies, configure MariaDB, initialize the database, and start the application.

### 4. Open the Website

Open a web browser and navigate to:

[http://localhost:3000](http://localhost:3000)

The Downtown Donuts website should now be running locally with full customer comments functionality.



## Design Decisions

### 1. Brand Guidelines and Appearance

I wanted to maintain a consistent scheme throughout the website while following the brand guidelines provided by the client. I chose to alternate between dark green and seasalt backgrounds to help separate the different sections of each page. Saffron was primarily used for buttons, dividers, and hover effects to draw attention to certain elements without overusing the color.

### 2. Mobile-Friendly Design

Since mobile-friendliness was one of the priorities, I wanted the website to maintain a similar appearance and functionality regardless of the device being used. I accomplished this by using Flexbox, CSS Grid, and media queries to adjust the layout of each page based on the screen width. Elements that are displayed side by side on a desktop are typically stacked vertically on mobile devices. Though, I did not test this on a cell phone, I conducted the simulations with FireFox's (ctrl+shift+m) mobile development feature. 

### 3. Online Ordering

I wanted customers to have easy access to online ordering without having to navigate to another page, so this was implemented into the bottom of the home page with an automatic scrolling feature (commonly used in modern websites) after clicking an Order Online button easily found when you first connect to the website. This gives customers the ability to quickly place an order right away or view the menu with a button to another page. I felt that these two immediate/easily-accessible options were the most important features of the site.

### 4. Menu PDF

Rather than recreating the entire menu in HTML, I decided to embed the PDF provided by the client directly into the Menu page using an iframe. The original menu looks good and this was a faster solution. Cutting time spent on development saves customers financial resources. This implementation method also allows the menu to be updated in the future by simply replacing the PDF, which will likely be made every time the menu is changed. I also included a button to open the PDF separately in case a customer's browser does not properly display the embedded PDF or if they want save/print it quickly.

### 5. Customer Comments and Pagination

I chose to display customer comments in individual cards with the customer's name, comment, and submission date. Comments are displayed in order from newest to oldest so that the most recent feedback is seen first. I also implemented server-side pagination to limit the number of comments displayed to ten per page. This prevents the page from becoming unnecessarily long as more comments are added and limits the number of comments that need to be retrieved from the database at once.



## Edge Cases

### 1. Server/API Unreachable

I used the JavaScript `fetch()` method to submit customer comments asynchronously rather than relying on the default HTML form submission. If the server is unreachable, the `.catch()` method displays an error message informing the user that they are unable to connect to the server. The submit button is then re-enabled and the user's input is retained so they can attempt to submit their comment again.

### 2. Whitespace-Only Input

I used the `.trim()` method server-side to remove leading and trailing whitespace from both the name and comment fields. If either field is empty after removing the whitespace, the submission is rejected and an error message is displayed asking the user to complete both fields.

### 3. Extremely Long Input

I limited the name field to 100 characters and the comment field to 1,000 characters using the HTML `maxlength` attribute. Since client-side validation can be bypassed, I also check the length of both fields server-side before inserting the comment into the database. If either field exceeds this maximum length, the submission is rejected and an error message is displayed.

### 4. Rapid Double-Clicking of the Submit Button

I used JavaScript to disable the submit button immediately after the form is submitted. The button's text is also changed to "Submitting..." to indicate that the submission is being processed. This prevents the user from accidentally submitting the same comment multiple times by rapidly clicking the button. If the submission fails, the button is re-enabled so the user can try again. There may be a more modern and secure approach to implementing preventative measures for rapid clicks, but this seemed to work well against a human-user, at least.



## Challenges & Learnings

### 1. Pug Indentation and Page Layout

One of the issues I encountered while developing the home page was that the featured product section was interfering with the layout of the welcome section. It just wasn't behaving as intended... Initially, I thought the issue was related to my CSS styling. After reviewing the Pug file, I realized that the elements were incorrectly nested due to their indentation.

I resolved this by reorganizing the sections and correcting the indentation. This helped me better understand the importance of indentation in Pug and how the parent-child relationships between HTML elements affect CSS Flexbox and Grid layouts. Python is similar in this aspect. This project has made me feel more comfortable with Pug and I like it better than directly writing HTML since it's much cleaner and easier to read without all the repetitive opening/closing brackets. Not to mention, all the special case-rules to remember. However, it's not something I've ever used prior to this class so it's very foreign to me.

### 2. MariaDB Table Initialization

When attempting to create the new comments table, I initially tried executing the SQL file directly from the terminal. This resulted in a message stating that log file support was not available, and the comments table was not created.

I resolved this by logging into MariaDB and using the `SOURCE` command to execute the SQL file. I then used `SHOW TABLES` and `DESCRIBE comments` to verify that the table had been created correctly. This taught me an alternative method of executing SQL files and how to verify the structure of a database table.

### 3. Mobile Pagination Layout

While testing the comments page on a mobile device, I noticed that the pagination buttons were stacked vertically rather than being displayed side by side. After reviewing my CSS, I realized that the global mobile styling for navigation elements was also being applied to the pagination navigation.

I resolved this by adding `flex-direction: row` to the pagination styling within the mobile media query in `comments.css`. This allowed me to override the global styling without affecting the main navigation. This helped me better understand CSS specificity and how global and page-specific stylesheets can interact with one another. Of course, there were other solutions that I considered but they would have resulted in a lot more code changes.



## Citations

### Course Materials

- CS208 Full-Stack Final Project Starter Code: Provided.
- Downtown Donuts Brand Guidelines: Provided.
- Downtown Donuts Menu PDF: Provided.
- Downtown Donuts Company Logo: Provided.
- CS208 Course Materials and Previous Lab Assignments.

### Fonts

- [Google Fonts - Italianno](https://fonts.google.com/specimen/Italianno)
- [Google Fonts - Montserrat](https://fonts.google.com/specimen/Montserrat)

### Images and Brand Assets

- [DoorDash Logo - Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DoorDash_Logo.svg)
- [Uber Eats Logo - Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Uber_Eats_2020_logo.svg)

The home page photograph, classic donut photograph, specialty donut photograph, coffee photograph, and donut shop interior photograph were generated using OpenAI's image generation tool.

### Online Resource Assistance

- [OpenAI ChatGPT](https://chatgpt.com/)

ChatGPT was used throughout the development of this project to assist with planning, page layout, code examples, troubleshooting, image generation and assisted learning.

- [PugJS](https://pugjs.org/)

The official pug website was used throughout development primarily for language references.

- [Google](https://google.com/)

Google search engine and AI Overview was used heavily throughout development, I did not gather all links or websites used as I'd often forget to once I figured out a solution and the list would have been quite extensive. However, no exact copies of code was used from any external resources.


### Additional Notes

Before I started working on this project, I wrote out the structure to understand it a little more before beginning and came up with some basic ideas on a digital notepad. I also kept a change log which I had used up until later deciding it was too time consuming and my git commits were already doing that job, so I stopped using it. However, I'll paste what I have below:

Database Connection --> bin/db.js
Web Server Start --> bin/www

Website Styling --> public/style.css

GET and POST handling --> routes/index.js

Database Schema --> setup_scripts/create_demo_table.sql ++ install_db.sh

Homepage --> views/index.pug

Shared HTML layout --> views/layout.pug

Express config --> app.js
````
--- Starter Code Includes:
   |- Express 5
   |- Pug
   |- MySQL2
   |- Nodemon
   |- GET and POST route examples
````
===============================================================================

Web design Notes:
````
-- Color Palettes:
  |- Dark Green: #10291D
  |- Saffron: #F7C64A (yellow)
  |- Seasalt: #F7F7F7 (white)
  |- Cool Gray: #7D7E9A (indigo, color picker used since the hex code was saffron)
  |- Black: #000000

-- Fonts:
  |- Italianno Regular -- Company name / decorative branding
  |- Montserrat Regular -- Headings, paragraphs, navigation, general text
````
===============================================================================

Web Structure:
````
*views
    |- index.pug
    |- layout.pug
    |- error.pug
     |+ about.pug
     |+ comments.pug
     |+ menu.pug
````
===============================================================================

Web Layout:

			        (Header/Nav)
			       Downtown Donuts 
		  Home	    Menu	About Us    Comments


			    (Main/Block Content)
	index						menu
	about						comments

			          (footer)
		        Downtown Donuts | Since 1992


===============================================================================

.:: PROJECT PLAN ::.
````
Replace routes X
Create shared website layout X
Create new page templates X
Create basic CSS stylesheet, update as necessary X
Add logo X
Design home page X
 |- Two primary buttons to view menu and order online, easier for customers
 |- Automatic scroll-down for online order option buttons, will be non-functional.
 |- Some visual elements or images

Design menu page X
 |- Render pdf is fine 

Design about us page X
 |- Simple story with some visual elements
 |- Contact section below

Implement customer comments system X
 |- Utilize database to store/retrieve comments
 |- Text box to add comment with a username and star-based rating, no login feature.
 |- Debug button to remove comments

Implement validation, pagination and error handling X
Implement accessibility features X
Update README 
````
===============================================================================

Change Log:
````
- Added 3 webpage files (about, comments, menu)
- Modified page routing (routes/index.js) to simplify for later functionality. [ ADD NAVIGATION BETWEEN PAGES + DB QUERIES + POST ROUTE FOR COMMENTS LATER ]
 * res.render() renders the Pug template and passes the title variable to it.
- Modified layout.pug to create a shared webpage template layout.
- Modified all web pages for a simple template to ensure functionality. Works.
- Created basic css layout utilizing desired color definitions, mobile scaling needs to be implemented.
- Added logo and implemented to the layout. Modified stylesheet to display the logo link as a block element.
- Added hover/focus transitions for the logo and nav links in the stylesheet.

** Ready to begin implementing content in pages ***

- Restructuring CSS stylesheet content into multiple sheets based on pages, getting too cluttered.
 |- Added "block styles" to index.pug to call the new index.css stylesheet.

***NOTE: Mobile display should be adjusted later to show both buttons immediately. Currently requires scrolling.

- Added homepage image, updated index.css / index.pug
- Adjusted homepage image scaling (index.css)
- Added featured product section below welcome section on index page with 3 images generated by ChatGPT. Adjusted homepage scaling again. Adjusted for mobile viewing.
- Added company introduction section below featured product section with "Our Story" button that links to the about us page.
- Added online ordering section below the company introduction section with 2 official company logos sourced from wikimedia.
(https://commons.wikimedia.org/wiki/File:DoorDash_Logo.svg)
(https://commons.wikimedia.org/wiki/File:Uber_Eats_2020_logo.svg)
````