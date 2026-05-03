# Assignment 2: Internet Explorer & Client-Server Architecture

## Goal
Draw and explain the client-server architecture and trace the journey of a website request.

---

## 1. Client-Server Architecture Overview

In the world of web development, the **Client-Server Architecture** is the foundation. It is a distributed application structure that partitions tasks between providers of a resource or service (servers) and service requesters (clients).

### The Players:
- **The Client**: Usually your web browser (Chrome, Safari, Edge). It is the requester.
- **The Server**: A powerful computer that "serves" data. It stores the website files (HTML, CSS, JS, Images).

```mermaid
graph LR
    A[Client / Browser] -- HTTP Request --> B[Internet / DNS]
    B -- Request --> C[Server]
    C -- HTTP Response --> B
    B -- Website Data --> A
```

---

## 2. Tracing the Journey: Opening a Website

When you type `www.google.com` into your address bar and hit Enter, the following 6 steps happen in milliseconds:

### Step 1: DNS Lookup
The browser doesn't know where `google.com` is. It asks a **DNS (Domain Name System)** server to translate the domain name into an **IP Address** (e.g., `142.250.190.46`).

### Step 2: Establishing a Connection (TCP/IP)
Once the IP is found, the browser establishes a connection with the server using the **TCP/IP three-way handshake**. This ensures a reliable connection.

### Step 3: Sending the HTTP Request
The browser sends an **HTTP Request** to the server. It says: *"Hey, I'd like the index.html file for this website."*

### Step 4: The Server Processes the Request
The server receives the request, finds the requested files in its storage, and prepares a response.

### Step 5: Sending the HTTP Response
The server sends back an **HTTP Response**. This includes a status code (like `200 OK`) and the actual content of the webpage (HTML, CSS, etc.).

### Step 6: Rendering the Webpage
The browser receives the code and starts "painting" the website on your screen. It downloads additional assets like images or fonts as it reads the HTML.

---

## Conclusion
The client-server model is a cycle of **Requests** and **Responses**. Without this architecture, the modern internet as we know it would not exist!
