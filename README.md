# Widcat

I had an empty spot on my iPhone lock screen, so now a cat lives there.

It gets up at 6, drives to work and pretends to be busy on a laptop. By 11 pm it's asleep. Every five minutes it says something new. It might ask if you've had any water, or why you're looking at your phone again.

The cat only speaks Turkish for now.

![Max, Zurna, Judy, Nero and Keanu, some of their poses, and the lock screen drawings](preview.svg)

## Pick a cat

There are five, and they're all based on real cats.

Max is orange and fluffy, with a nick in one ear. Zurna is skinny and black and wears a red collar. Judy is white with ginger and black patches and a black smudge on the nose. Nero is black from head to tail. Keanu is a gray British Shorthair and a bit rounder than the others.

You can give any of them your own cat's name.

About four times a day Keanu puts on a costume for half an hour and talks like whoever it's dressed as. I won't say who the outfits are, but the name is a hint.

## A normal day

| Time | What the cat is doing |
| --- | --- |
| 06:00 | Waking up, stretching |
| 07:00 | Waiting for breakfast |
| 08:00 | Driving to work |
| 09:00 | On the laptop |
| 10:00 | Watching birds from the window |
| 11:00 | Having some water |
| 12:00 | Asking for lunch |
| 13:00 | Full |
| 14:00 | Being a loaf |
| 15:00 | Back on the laptop |
| 16:00 | In a box |
| 17:00 | Stuck in traffic |
| 18:00 | Out for a run |
| 19:00 | Asking for dinner |
| 20:00 | Full again |
| 21:00 | Watching you |
| 23:00 | Asleep |

It doesn't work weekends. The laptop is for movies and games then, and the car is for going out. The traffic is the same.

It has a bit over 400 things to say. Some are questions it answers itself five minutes later, and a few are short stories that take half an hour to finish. If you pick up your phone at 3 am it may open one eye and ask what you're doing up. On New Year's Eve it skips bedtime and counts down to midnight with you.

## Putting it on your phone

You need iOS 26.4 or later, the current Claude app and a Claude plan that includes widgets.

1. Download `widget.js` and `widget.json`.
2. Start a new chat in Claude, attach both files and write "Set this up as my iPhone widget. Use the code as it is and don't change the design."
3. Hold down on your lock screen, tap Customize, add Widgets from Claude and pick Widcat.

You can put it on the home screen too. That's where you get the cat in color.

## Changing the cat

Hold down on the home screen widget and tap Edit Widget. The row names there come from the Claude app and I can't change them, so here's what they do. Option is where you pick the cat. Text is its name, which shows up on the medium size and larger, and if you leave it empty the cat keeps its own. If you turn on Enabled, the cat changes pose every half hour and doesn't stick to the schedule above.

On the lock screen iOS paints everything in the color of your clock, so the cats turn into lighter and darker versions of the same color.

If you want it to say your own things, add them to the `OWN` list in `widget.js`. You'll see one about every hour during the day. Keep them under 30 characters or so, the lock screen doesn't fit much more. There's also a `BIRTHDAY` line if you want it to remember yours. The rest of what it says sits right around those two. Translate that and you've got a cat that speaks your language.

The drawings are in the same file, under `posesFor`. To add a cat of your own, start with `BUILDS` for its shape and `COATS` for its colors. The costumes and their lines are in `COSTUMES`, and any cat can have them.

It never goes online and doesn't read your location or anything personal.

I came up with the idea and made it together with Claude.
