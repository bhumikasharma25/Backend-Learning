# Day 01 — Client-Server Architecture

## 1. Client-Server Architecture

Client-server architecture is a computing model in which a client requests resources or services from a server, and the server processes the request and returns a response.

**Communication flow:**

Client → Request → Server → Processing → Response → Client

### Client
A device or software application that requests resources or services.

Examples:
- Web browsers
- Mobile applications
- Postman
- curl
- Another backend service

### Server
A system or software application that listens for incoming requests, processes them, executes business logic and returns responses.

Responsibilities:
- Authentication and authorization
- Data validation
- Business logic execution
- Database communication
- File handling
- Error handling

### Database
A system responsible for storing, retrieving and managing data.

The backend server processes requests, whereas the database stores and manages data.

## 2. Hardware Server vs Software Server

| Hardware Server | Software Server |
|---|---|
| Physical machine | Running software application |
| Provides computing resources | Handles incoming requests |
| Contains CPU, RAM and storage | Executes application logic |

A separate physical machine is not necessary to run a server. A personal laptop can host multiple server applications.

## 3. Types of Architecture

### 1-Tier Architecture
The presentation, application logic and data reside within a single local system.

Example: Offline desktop application with SQLite.

### 2-Tier Architecture
The client contains the presentation and application logic and communicates directly with the database server.

Flow: Client ↔ Database

Example: Java application connected directly to MySQL using JDBC.

### 3-Tier Architecture
The presentation, application and data tiers are separated.

Flow: Client ↔ Backend Server ↔ Database

Advantages:
- Improved security
- Scalability
- Maintainability
- Separation of responsibilities
- Centralized business logic
- Reusability

Project examples: PW SOS and ClassForge.

## 4. Stateful Communication

The server maintains conversational or session state that is used when processing subsequent requests.

Example: Session-based authentication.

Working:
1. User logs in.
2. Server creates a session.
3. Client receives a session ID.
4. Client sends the session ID with subsequent requests.
5. Server retrieves the stored session to identify the user.

## 5. Stateless Communication

Each request contains the information necessary for independent processing. The server does not depend on stored conversational context from previous requests.

Example: Self-contained JWT-based authentication.

Advantages:
- Easier horizontal scaling
- Reduced dependency on server-side session storage
- Independent request processing

Important: Stateless communication does not mean that the server cannot use a database.

## 6. Stateful vs Stateless

| Stateful | Stateless |
|---|---|
| Maintains conversational state | Requests are independent |
| Depends on stored session context | No stored conversational context required |
| Generally more complex to scale | Generally easier to scale |
| Session-based authentication | Self-contained JWT authentication |

## 7. Why Does a Website Remember Login if HTTP Is Stateless?

HTTP itself does not maintain information about previous requests.

However, applications built on top of HTTP can maintain authentication using cookies, sessions and tokens.

Session-based authentication:
The client sends a session ID, and the server retrieves the associated session.

Token-based authentication:
The client sends a token, such as a JWT, and the server validates its signature, expiry and relevant claims.

Refreshing a page does not necessarily remove authentication credentials stored in cookies or other persistent storage.

Therefore, the server can identify the user with subsequent requests without requiring another login.

## 8. Practical Implementation — Node.js HTTP Server

We created a server using the built-in node:http module without installing external frameworks.

Important methods:

| Method / Property | Purpose |
|---|---|
| require("node:http") | Imports the built-in HTTP module |
| http.createServer() | Creates an HTTP server |
| server.listen() | Listens for incoming connections |
| req.url | Contains the requested path and query string |
| req.method | Identifies the HTTP request method |
| res.writeHead() | Sets response status and headers |
| res.setHeader() | Sets a response header |
| res.statusCode | Sets the response status code |
| res.end() | Completes the HTTP response |

## 9. Server Lifecycle

Node.js continues running after server.listen() because the listening server creates an active network resource monitored by the event loop.

The server remains available to receive requests until it is closed or the process terminates.

Ctrl + C can stop the running server in the terminal.

## 10. Basic Routing

Routing determines which operation or response should be performed based on the incoming request's path and, commonly, its HTTP method.

Implemented routes:

| Route | Status | Purpose |
|---|---|---|
| / | 200 | Welcome message |
| /about | 200 | Application information |
| /health | 200 | Basic server health check |
| Unknown path | 404 | Resource not found |

Our current implementation checks the raw request URL only. Production routing also considers HTTP methods, query parameters and other factors.

## 11. Testing Using curl

curl is a command-line tool used to communicate with servers and transfer data.

Commands used:

    curl http://localhost:4000
    curl -i http://localhost:4000
    curl -i http://localhost:4000/about
    curl -i http://localhost:4000/health
    curl -i http://localhost:4000/random

The -i flag displays HTTP response headers along with the response body.

## 12. Important Interview Questions

**Q1. Can a backend server also act as a client?**

Yes. A backend server can send requests to another backend service and act as its client.

**Q2. Why should the frontend not directly access the database in a typical web application?**

To protect database credentials, enforce authorization, validate requests and centralize business logic.

**Q3. Does a backend require a frontend to function?**

No. Backend services can be consumed by browsers, mobile applications, curl, Postman and other backend services.

**Q4. Why does Node.js continue running after server.listen()?**

Because the listening server creates an active network resource that keeps the Node.js process alive.

**Q5. Is HTTP stateful or stateless?**

HTTP is stateless, but applications built on top of it can maintain state using sessions, cookies and tokens.

**Q6. Why does the browser request /favicon.ico?**

The browser may automatically request the website's icon, which is commonly displayed in the browser tab.

**Q7. What is the difference between a backend server and a database?**

A backend server handles application logic and requests, while a database stores, retrieves and manages data.

**Q8. What is a port?**

A numbered network communication endpoint used to identify a particular service.

## 13. Key Takeaways

- Client and server are communication roles.
- Multiple clients can communicate with the same backend.
- Backend servers do not require a frontend to function.
- A laptop can host a server.
- Three-tier architecture separates presentation, business logic and data.
- HTTP is stateless.
- Applications can maintain authentication state over HTTP.
- Node.js can create HTTP servers without external frameworks.
- Routing allows servers to return different responses for different requests.

## 14. Practical Results

- HTTP server creation: Passed
- Browser communication: Passed
- Root route: Passed
- About route: Passed
- Health check route: Passed
- Unknown route handling: Passed

**Status: Day 01 Completed.**