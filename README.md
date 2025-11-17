#  React Lottery Game

A simple and fun Lottery Game built with **React**.  
Every time you click **"Buy New Ticket"**, the app generates a new random ticket.  
If the sum of the ticket numbers matches the winning condition, you win!

This project was created to practice **React props**, **state**, **component structure**, and **basic game logic**.
# Live Demo
click on=> https://sangardev.github.io/react-lottery-game/
---

##  Features

- Generates a random ticket of numbers  
- Click a button to generate a new ticket  
- Customizable ticket length  
- Customizable winning condition  
- Winning message shown when sum matches the winning rule  
- Simple and clean UI with smooth hover effects  

---

##  How the Game Works

- The ticket is an array of random digits (0–9)
- Game checks if:  
  **sum of numbers === winningSum**  
- If true → player wins 

Example:  
If winningSum = **15**  
Ticket = **[5, 4, 6] → sum = 15** → WINNER 

---

##  Tech Stack

- **React**
- **JavaScript (ES6+)**
- **CSS3**
- **Vite** (for development server)

## How to Run This Project in VS Code

### 1. Open the Project in VS Code
- Open VS Code  
- Go to **File → Open Folder**  
- Choose your project folder

### 2. Install Dependencies
Open the terminal in VS Code (**Ctrl + `**) and run:

```bash
npm install

npm run dev
run this link in the browser
http://localhost:5173/

