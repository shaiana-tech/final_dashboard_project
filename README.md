Project 4 README



**Overview**

This project deploys the personal dashboard I've been creating throughout the semester by using HTML, CSS, JavaScript, Node.js, and Express. It combines interactive front-end features with a back-end server that handles requests and provides data through API endpoints.



**Deployment Steps**

I used Render again for deployment



Deployment configuration:

* Build Command: npm install
* Start Command: node server.js



To deploy the project:

1. Upload the project files to a GitHub repository
2. Create a new web service in Render
3. Connect the GitHub repository
4. Configure the build and start commands
5. Deploy the application



**Environment Variable Setup**

I used an environment variable named GREETING

The variable is accessed in server.js using: process.env.GREETING



To configure it in Render:

1. Open the web service's Environment settings
2. Add an environment variable with the key GREETING
3. Enter the desired greeting as its value
4. Save and redeploy the application



Here is the greeting: https://final-dashboard-project.onrender.com/api/message 



**Special Configuration**

* Node.js version is specified in the .node-version file

  * I had to use a different node version in order to get a successful deployment because it failed the first time
* The .gitignore file excludes the node\_modules folder

