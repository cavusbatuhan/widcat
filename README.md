# Ev Kedisi

*Turkish for "house cat".*

I had an empty spot on my iPhone lock screen, so now a cat lives there.

It gets up at 6, drives to work, pretends to be busy on a laptop, gets stuck in traffic, goes for a run and is asleep by 11. Every five minutes it says something new. Sometimes it asks whether you've had any water. Sometimes it just wants to know why you're looking at your phone again.

The cat only speaks Turkish for now.

![The cat in all its poses, in orange and black, plus the simpler lock screen drawings](preview.svg)

## What it does all day

| Time | Weekdays | Weekends |
| --- | --- | --- |
| 06:00 | Wakes up and stretches | Same |
| 07:00 | Waits for breakfast | Same |
| 08:00 | Drives to work | Goes for a drive |
| 09:00 | Works on the laptop | Watches a movie |
| 10:00 | Keeps an eye on the birds | Same |
| 11:00 | Has a glass of water | Same |
| 12:00 | Wants lunch | Same |
| 13:00 | Is full and happy | Same |
| 14:00 | Turns into a loaf | Same |
| 15:00 | Back on the laptop | Plays games |
| 16:00 | Sits in a box | Same |
| 17:00 | Stuck in traffic | Stuck in traffic, coming back |
| 18:00 | Goes for a run | Same |
| 19:00 | Wants dinner | Same |
| 20:00 | Is full again | Same |
| 21:00 | Watches you | Same |
| 23:00 | Sleeps, mostly | Same |

There are a bit over 350 lines in there. Now and then it asks a question and answers it five minutes later, or tells a short story over half an hour. If you check your phone at 3 am, it may open one eye and ask what you're doing up.

## Putting it on your phone

You need an iPhone with iOS 26.4 or later, the current Claude app, and a Claude plan that includes widgets.

1. Download `widget.js` and `widget.json`.
2. Start a new chat in Claude, attach both files and write: "Set this up as my iPhone widget. Use the code as it is and don't change the design."
3. Touch and hold your lock screen, tap **Customize**, add **Widgets** from Claude, then pick Ev Kedisi.

It works on the home screen too, where you get the cat in color.

## Settings

Touch and hold the widget on your home screen and tap **Edit Widget**. The Claude app picks the row names, so they're a little vague:

- **Text** is the cat's name. You'll see it on the medium and larger sizes.
- **Option** is the coat. `Turuncu` is the fluffy orange one, `Siyah` is the slim black one with a collar.
- **Enabled** makes the cat change pose every half hour. When it's off, the cat sticks to the schedule above.

iOS tints everything on the lock screen to match your clock, so the coat color won't show there. The orange cat looks light and the black one looks darker.

## Making it yours

Everything is in `widget.js`.

To add your own lines, put them in `OWN`. They come up about once an hour during the day. Around 30 characters is as much as the lock screen can fit. The schedule and the built-in lines are in `DAY`, `CHAT`, `DUOS` and `STORIES`, and that's also where to start if you'd like to teach the cat another language.

The drawings are in `posesFor`, and the colors are in `COATS`, `SUN` and `MOON`.

The widget doesn't go online, and it doesn't read your location or any personal data.

## Credits

The idea is mine ([cavusbatuhan](https://github.com/cavusbatuhan)). I made the drawings and the code together with Claude.
