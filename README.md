# Matter.js Physics Demo

A small browser-based physics demonstration built with [p5.js](https://p5js.org/) and [Matter.js](https://brm.io/matter-js/).

The demo creates an 800 x 400 canvas with:

- A bouncing red ball
- A static brown ground platform
- Static red and green blocks
- A slanted yellow platform
- Matter.js gravity and collision physics

## Run the Demo

Because the project uses local JavaScript files, serve the folder with a local web server.

### Option 1: VS Code Live Server

1. Open this folder in VS Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

### Option 2: Python

From the project folder, run:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000> in a browser.

### Option 3: Node.js

If you have the `serve` package available, run:

```bash
npx serve .
```

Open the local URL shown in the terminal.

## Controls

There are currently no keyboard or mouse controls. The simulation starts automatically when the page loads.

## Project Files

| File | Purpose |
| --- | --- |
| `index.html` | Loads the libraries, stylesheet, and sketch. |
| `sketch.js` | Creates the Matter.js world and draws the simulation with p5.js. |
| `style.css` | Removes default page spacing and displays the canvas as a block. |
| `matter.js` | Local Matter.js physics engine. |
| `p5.js` | Local p5.js library. |
| `p5.dom.min.js` | p5.js DOM helpers. |
| `p5.sound.min.js` | p5.js sound library. |
| `p5.play.js` | Local p5.play library. |

## Customization

Edit `sketch.js` to change the simulation. Useful values to adjust include:

- Canvas dimensions in `createCanvas(800, 400)`
- Body positions and sizes
- The ball's `restitution`, which controls its bounce
- Platform angles and colors
- Additional Matter.js bodies and collision behavior

## License

No license is currently specified for this project.
