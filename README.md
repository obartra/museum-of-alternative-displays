<h1 align="center">
  <a href="https://altdisplays.com/"><img src="docs/brand/museum-poster.jpg" width="100%" alt="Museum of Alternative Displays. An illustrated Nixie tube glows orange against a blue disc."></a>
</h1>

<p align="center">
  <strong><a href="https://altdisplays.com/">Visit</a></strong> &nbsp;·&nbsp;
  <a href="https://altdisplays.com/index/">Collection</a> &nbsp;·&nbsp;
  <a href="https://altdisplays.com/teach/">Teachers</a> &nbsp;·&nbsp;
  <a href="#run-it-locally">Code</a>
</p>

Explore a free, multilingual 3D museum of display technologies, from [shadows on cloth](https://altdisplays.com/piece/shadow-play/) to [light in fog](https://altdisplays.com/piece/fog-screen/). Turn the models, look inside them and switch from day to night.

This museum began with Blair Neal’s [Survey of Alternative Displays](https://blair-neal.gitbook.io/survey-of-alternative-displays), an ongoing guide to display technologies for artists and designers since 2015.

## How would you build a clock?

It’s **12:38** in each picture. Pick a clock and start the 3D model to see your local time.

<p align="center">
  <a href="https://altdisplays.com/piece/split-flap/?view=flaps&amp;lights=on"><img src="public/posters/split-flap-day-760.webp" width="32%" alt="Look inside the black and white split-flap station clock"></a>
  <a href="https://altdisplays.com/piece/nixie-tube/?view=stack&amp;lights=off"><img src="public/posters/nixie-tube-night-760.webp" width="32%" alt="Look across a row of glowing orange Nixie tubes at night"></a>
  <a href="https://altdisplays.com/piece/drone-show/?view=field&amp;lights=on"><img src="public/posters/drone-show-day-760.webp" width="32%" alt="Stand on the field below a clock made of flying lights"></a>
</p>

* **[With flaps](https://altdisplays.com/piece/split-flap/?view=flaps&lights=on)** · Look behind the seconds. The next number is already waiting on the drum.
* **[With neon](https://altdisplays.com/piece/nixie-tube/?view=stack&lights=off)** · Look sideways through the glass. Each numeral has its own place in the stack.
* **[With drones](https://altdisplays.com/piece/drone-show/?view=field&lights=on)** · Watch the digits break apart and gather into a globe. Every point of light is an aircraft.

Each label explains how the display works, what it does well and where it fails. Follow the sources to papers, patents and archive pictures.

## Follow a line on the floor

[![Inside the museum. Green and blue lines run between the exhibits towards the next hall.](public/walk-day-1600.webp)](https://altdisplays.com/#walk)

[Come in](https://altdisplays.com/) and go from one exhibit to the next. Step up to any of them, turn it round, look closer and make it dark, or follow a guide to meet the [people behind the displays](https://altdisplays.com/people/).

* 🟢 **[Women in the museum](https://altdisplays.com/#tour-women)** · Elma Farnsworth welded parts of early television tubes. Her face was among the first images her team transmitted. [Read the tour](https://altdisplays.com/tour/women/).
* 🔵 **[Black inventors and artists](https://altdisplays.com/#tour-black)** · How did Marie Van Brittan Brown and Albert Brown use a television to see who was at their door? [Read the tour](https://altdisplays.com/tour/black/).

## Bring a ghost into the classroom

Can you make a bright shape float beside a toy? [Try Pepper’s ghost](https://altdisplays.com/teach/peppers-ghost/try/) with a phone and a clear plastic sheet. Then [look into the theatre pit](https://altdisplays.com/piece/peppers-ghost/?view=pit) to find the actor.

[Find a class activity](https://altdisplays.com/teach/) by age, subject, time and equipment. Project the question, share a pupil link or print the answer separately. Choose a museum language for the activities, diagrams and printouts. Try the setup yourself before using it with pupils.

[Illustrated preparation guide (PDF)](docs/class/review/trial/illustrated-guide.pdf) · [Sample class print (PDF)](docs/class/review/trial/ghost.pdf)

## Run it locally

Built with **TypeScript**, **three.js** and **Vite**. You’ll need Node.js 22 or newer. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the address Vite prints. To check a change, run `npm run check`. To test the production pages, run `npm run build` followed by `npm run crawl` with Python 3 installed.

## Help build the museum

* **Found an error?** [Open an issue](https://github.com/obartra/museum-of-alternative-displays/issues/new) with the exhibit link and a source or screenshot.
* **Know another language?** [Translate a label](TRANSLATING.md) or improve an existing translation.
* **Have a display in mind?** Start with the [collection rules](docs/handbook.md#rules-of-the-collection) and [how to add a piece](docs/handbook.md#adding-a-piece).
* **Curious about the code?** The [project handbook](docs/handbook.md) maps the files and explains how the models, walk, tours and offline museum work.

---

<a href="docs/brand/"><img src="public/icons/icon-192.png" align="left" width="44" alt="MUAD. Read about the museum mark."></a>

**Museum of Alternative Displays** by [Os Bartra](https://altdisplays.com/about/)<br>
[Code under MIT](LICENSE) · [Texts and models under CC BY-SA 4.0](LICENSE.md) · [Credits and reuse](docs/handbook.md#licence)
