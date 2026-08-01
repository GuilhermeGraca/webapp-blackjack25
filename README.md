<a id="readme-top"></a>

<!-- PROJECT LOGO & HEADER -->
<br />
<div align="center">
  <a href="https://github.com/GuilhermeGraca/WebApp-BlackJack">
    <img src="preview/logo.png" alt="Project Logo" width="100" height="100" style="border-radius: 8px; object-fit: cover;">
  </a>
  <h3 align="center">WebApp BlackJack 25</h3>
  <p align="center">
    An academic project developed for the <strong>Produção de Conteúdos Multimédia</strong> course at <strong>ISEL (Instituto Superior de Engenharia de Lisboa)</strong>.
    <br />
    <br />
    <a href="#about-the-project"><strong>Explore the Documentation »</strong></a>
    <br />
    <br />
    <a href="https://github.com/GuilhermeGraca/WebApp-BlackJack/issues">Report Bug</a>
    &middot;
    <a href="https://github.com/GuilhermeGraca/WebApp-BlackJack/issues">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
        <li><a href="#features--key-highlights">Features & Key Highlights</a></li>
      </ul>
    </li>
    <li><a href="#lessons-learned">Lessons Learned</a></li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation--running-locally">Installation & Running Locally</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

---

<!-- ABOUT THE PROJECT -->
## About The Project

<div align="center">
  <video src="https://github.com/GuilhermeGraca/WebApp-BlackJack/raw/main/preview/bjpreviewvideo.mp4" controls="controls" style="max-width: 100%; border-radius: 8px;"></video>
  <br />
  <p align="center">
    <em>If the embedded video above is not displaying correctly, <a href="https://github.com/GuilhermeGraca/WebApp-BlackJack/raw/main/preview/bjpreviewvideo.mp4"><strong>click here to watch/download the video demo »</strong></a></em>
  </p>
</div>
<br />

This repository contains **WebApp BlackJack 25**, an academic project developed from scratch for the *Produção de Conteúdos Multimédia* course at **ISEL (Instituto Superior de Engenharia de Lisboa)** in 2024.
The primary goal of this project is to implement an interactive web-based card game using Object-Oriented Programming principles in JavaScript, introducing a custom 25-point rule system. It provides an engaging browser experience while demonstrating structured game logic, DOM manipulation, and responsive interface design.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

### Built With

* [![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
* [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
* [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
* [![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

### Features & Key Highlights

* **Custom 25-Point Gameplay**: A variation of the classic card game where the winning point threshold is set to 25 and Ace values adjust automatically between 11 and 1.
* **Automated Dealer Move Sequence**: The dealer draws cards sequentially with a timed interval until reaching at least 21 points or busting.
* **Dynamic DOM Manipulation**: Playing card graphics and real-time score totals are rendered dynamically on the page as the game progresses.
* **Responsive Game Controls**: Interactive buttons for drawing cards, standing, and starting a new game update their enabled state based on game progress.
* **Object-Oriented Architecture**: Game state, card decks, and hand evaluations are organized into dedicated JavaScript classes for clarity and maintenance.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- LESSONS LEARNED -->
## Lessons Learned

* **Object-Oriented JavaScript**: Structuring game logic using ES6 classes, static constants, and modular methods for maintainable code.
* **Deck Shuffling Algorithms**: Implementing the Fisher-Yates shuffle algorithm to ensure random and fair card distribution.
* **Asynchronous UI Updates**: Using timeouts to animate dealer actions sequentially without freezing the user interface.
* **DOM Event Handling**: Connecting user actions cleanly to game state updates and dynamically refreshing interface elements.
* **CSS Micro-Animations**: Enhancing the visual interface with smooth hover effects, shadow transitions, and responsive layout styling.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- GETTING STARTED -->
## Getting Started

Follow these instructions to set up a local copy of the project on your machine.

### Prerequisites

* A modern web browser such as Google Chrome, Mozilla Firefox, or Microsoft Edge.
* Git installed locally on your machine to clone the repository.

### Installation & Running Locally

1. **Clone the repository**:
   ```sh
   git clone https://github.com/GuilhermeGraca/WebApp-BlackJack.git
   ```
2. **Navigate to the project folder**:
   ```sh
   cd WebApp-BlackJack
   ```
3. **Run the application**:
   * Open the `blackjack/blackjack_oop.html` file directly in your web browser.
   * Alternatively, open the project in Visual Studio Code and use the Live Server extension to launch `blackjack/blackjack_oop.html`.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- USAGE -->
## Usage

* **Start a Game**: When the page loads, a new game starts automatically. The dealer and player each receive their initial cards.
* **Draw a Card**: Click the **Card** button to draw another card from the deck and increase your hand total.
* **Stand**: Click the **Stand** button when you are satisfied with your score. The dealer will then draw cards until reaching at least 21 points.
* **New Game**: Once a round finishes and the result is displayed, click the **New Game** button to reset the table and play again.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- CONTACT -->
## Contact

Guilherme Graça

* LinkedIn: [https://www.linkedin.com/in/guilherme-graça](https://www.linkedin.com/in/guilherme-graça)
* GitHub: [https://github.com/GuilhermeGraca](https://github.com/GuilhermeGraca)
* Project Link: [https://github.com/GuilhermeGraca/WebApp-BlackJack](https://github.com/GuilhermeGraca/WebApp-BlackJack)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* **ISEL (Instituto Superior de Engenharia de Lisboa)** for providing the academic foundation and resources.
* **Produção de Conteúdos Multimédia** course instructors for guidance throughout the 2024 academic year.
* Colleagues and peers who supported the testing and development of this project.

<p align="right">(<a href="#readme-top">back to top</a>)</p>
