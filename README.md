# Local lab

A local lab is your app running on your own machine with a few versions of one part of it, so you can click between them and use each one before you pick. The ideas are built into the app's real code, so everything outside the part being changed still works.

I like these better than mockups because you find out fast which idea you'd keep using.

`example/` is a small packing list app with a lab for adding items. To try it:

    sh example/lab/start.sh

Then open http://localhost:4000.

## Format

The lab lives in a `lab` folder in the project.

- `ideas.json` is the area being worked on and the ideas, in order. Each has a title and a short pitch.
- `start.sh` starts the app with the lab in it, on `PORT` if that's set.
- `demo.mp4` shows before and after.

`?v=0` is the app as it is today, on the pages it already has, running its own code. It isn't a copy, and it isn't a separate page built to hold the lab. `?v=1` is the first idea, and so on. The version you're on sticks while you click around. If the app looks empty without data, add sample data the way the app normally stores it.

`lab-bar.js` is the strip along the top for switching. Copy it or write one that fits your stack. `?bar=0` hides it, for recording or for putting the lab inside another page, and it stays hidden while you click around.
