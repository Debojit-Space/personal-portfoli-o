# How I built Taaza Khabar

Taaza Khabar is a calm browser game about delivering newspapers in India. You ride through the lanes on foot, on a cycle or on a scooty, point at a house and throw the paper there. You can [play it here](https://debojitbanik.com/games/taaza-khabar/).

![The college kid in a red cap cycling down a village lane, with a thatched hut and a bullock cart behind](/blog/taaza-khabar-ride.jpg)

When I was growing up, the newspaper was the only source of information for people. Every morning the delivery people would come, ring their bells and throw the paper. It fascinated me how accurately they landed it, exactly on the doorstep. It also felt nice that they came every day. The memory is calm and nostalgic for me, and that’s the reason I made this game.

I built it with Claude. I described what I wanted, mostly by talking, then played each version and said what to change. Claude wrote the code. These are the steps we went through.

## 1. I described the game first

My first request was one rough idea: an Indian guy on a cycle, delivering newspapers to Indian houses. Claude started building straight away, and I stopped it because I wanted to frame the idea properly.

Then I listed what mattered to me:

- Move with the WASD keys, point anywhere on a house, and throw the paper there.
- Walk, cycle or take a scooty.
- Keep the sound soft and the mood relaxed, like Alto’s Odyssey.
- Change the surroundings, and have a Zen mode.

I also asked Claude for ideas. The chai stall, the cows on the lane, kids playing cricket, the monsoon and the photo mode came from there.

## 2. I picked a view and played the first version

Claude asked whether the game should scroll sideways, like Alto’s Odyssey, or be seen from above. I chose the top view. The first playable version had four places to ride through, from a town to the tea hills.

## 3. I asked for more music

I liked the first tune, so we kept it and I asked for more to choose from. The music menu now has six tracks, including flute, santoor and slow piano with rain, plus one setting with only birds and breeze.

## 4. I changed the rider and asked for a village

The next day I changed the main character. The first rider had a moustache and a traditional look. I wanted a present-day college kid in a cap, doing a part-time paper round. I also asked for four more riders: a girl, a man, a boy and a woman in a sari.

I wanted different streets too. The ones we had were straight and symmetrical, with crossroads everywhere. I asked for an Indian village with uneven, winding lanes, huts, tea stalls and children studying under a tree. The older maps are built on a grid. For the village, Claude laid out each lane as its own curve.

## 5. I played it and asked for easier controls

Playing it showed me two problems.

- **The view:** I could only see the village from above. Claude began adding fixed side and behind-the-rider views, but I wanted to move the mouse and look around freely. That became Free look. Later I made the top view the default again, with Free look on a button.
- **The phone:** It was hard to steer on mobile. I asked for on-screen arrows, and for them to be faint enough not to distract from the scene.

## 6. I added one simple mission

Claude suggested a race against the temple bell, a train dash and a goat that steals a paper. I said no and kept it simple: ten papers, one stop at a time, starting with the tea stall and the panchayat office.

The point is to explore the village and find each place yourself. There is no timer. If you’re stuck, a Hint button shows a faint arrow. Each delivery gets a check mark, a “Yay!” and a chime.

## 7. I named it and put it online

While we were building it, the game was called Subah Ki Sair, a name Claude picked. Before publishing, I asked for more Hindi names and chose Taaza Khabar, which means “fresh news”.

Then I put the game on my website, so anyone can play it in the browser.

## What it’s made with

- **Three.js** draws the 3D world in the browser.
- **The houses, people and animals** are built in code from simple shapes. There are no downloaded 3D models.
- **The music and sounds** are also generated in code, in the browser. There are no audio files.
- **The game itself** is one HTML page, with the Three.js file beside it.
