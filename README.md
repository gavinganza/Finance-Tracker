#  Cryptocurrency Market Tracker

A full stack, high availability web application that tracks real time cryptocurrency market data. This project demonstrates advanced system engineering, DevOps practices, and secure web deployment.

##  Features

* **Real Time Data**: Integrates with the CoinCap/RapidAPI to fetch live prices, market cap, and 24h changes for top cryptocurrencies.
* **High Availability**: Deployed across multiple servers (**web-01** and **web-02**) with **HAProxy** acting as a load balancer to distribute traffic.
* **Secure Access**: Features a dedicated login system with a "Route Guard" to protect sensitive financial data.
* **Infrastructure Visibility**: Includes a server banner to identify which backend server is currently fulfilling the request.
* **Dynamic UI**: Responsive table with live search and sorting functionality (Price: High to Low, etc.).

##  Tech Stack

* **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
* **Backend**: Node.js, Express.js
* **DevOps**: 
    * **Load Balancer**: HAProxy
    * **Web Servers**: Nginx / Node.js
    * **Security**: SSL/TLS (Let's Encrypt), UFW Firewall
    * **Deployment**: Rsync & SSH

##  Project Structure

```text
finance-tracker/
├── server.js           # Express backend handling API requests
├── public/             # Static frontend files
│   ├── index.html      # Main tracker dashboard
│   ├── login.html      # Authentication page
│   ├── app.js          # Core logic (Route Guard, API fetching, Sorting)
│   ├── login.js        # Login validation logic
│   └── style.css       # Custom styling
└── config/
    └── haproxy.cfg     # Load balancer configuration

 Infrastructure Setup
1. Load Balancing (HAProxy)
The traffic to ganzagavin.tech is managed by HAProxy, which distributes requests between two web servers using a round-robin algorithm. SSL termination is handled at the load balancer level using Certbot.

2. Firewall Configuration
Security is enforced using ufw, allowing only essential traffic:

Port 22: SSH Management

Port 80/443: HTTP/HTTPS Traffic

Port 3000: Node.js backend

3. Deployment Workflow
Updates are pushed from the local development environment to the production servers using rsync to ensure consistency across the cluster:

rsync -avz -e "ssh -i ~/.ssh/id_rsa" ./public/ ubuntu@<SERVER-IP>:~/finance-tracker/public/

 Authentication
The application is protected by a session-based login system.

Username: admin

Password: password

 Author
Gavin Ganza System Engineer & Student at African Leadership University (ALU)

Link to youtube Demo video for Cryptocurrency Market Tracker
  https://youtu.be/oKvNc8JzN8U 