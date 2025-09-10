`index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Animation and JS Logic</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header>
    <h1>Interactive Animation Demo</h1>
  </header>

  <main>
    <section>
      <button id="animateBtn">Start Animation</button>
      <div id="box" class="box"></div>
    </section>

    <section>
      <form id="calcForm">
        <label for="num">Enter a number:</label>
        <input type="number" id="num" required />
        <button type="submit">Calculate Square</button>
        <p id="result"></p>
      </form>
    </section>
  </main>

  <script src="script.js"></script>
</body>
</html>
```


`styles.css`
```css
body {
  font-family: sans-serif;
  padding: 20px;
}

.box {
  width: 100px;
  height: 100px;
  background-color: coral;
  margin-top: 20px;
  position: relative;
}

/* Keyframe animation */
@keyframes moveRight {
  0% { left: 0; }
  100% { left: 300px; }
}

/* Transition (optional demo) */
button {
  padding: 10px 20px;
  transition: background-color 0.3s ease;
}

button:hover {
background-color: darkorange;
}
```

`script.js`
```javascript
// Part 1: Scope & Variables
let animationRunning = false;

// Part 2: Function with parameters & return value
function square(num) {
  return num * num;
}

// Event handler for form
document.getElementById("calcForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const value = parseInt(document.getElementById("num").value);
  const result = square(value);
  document.getElementById("result").textContent = `Square is: ${result}`;
});

// Part 3: Animation trigger
document.getElementById("animateBtn").addEventListener("click", () => {
  const box = document.getElementById("box");
  if (!animationRunning) {
    box.style.animation = "moveRight 2s forwards";
    animationRunning = true;
  } else {
    box.style.animation = "";
    animationRunning = false;
  }
});
```
