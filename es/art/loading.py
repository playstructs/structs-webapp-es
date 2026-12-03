"""The connecting animation, with the guild's badge where webapp has SN Corp's.

webapp's public/img/loading.gif (96x32, 31 frames), shown while a player logs
in (LoggingInViewModel) and while the tutorial loads, is a computer linking up
with a box reading "sn.c". The box flashes as the link arrives, but its letters
sit on the same pixels in every frame. This redraws them as "B.G.", as on the
guild's badge (art/logo.py), in each frame's own ink and background, and keeps
everything else: the frames, their timing and the loop.

es/public/img/loading.gif is served over webapp's at the same path.
loading.json records the upstream file it was drawn from; es/audit.cjs reports
it as stale if upstream redraws the animation.

    python3 -m pip install pillow
    python3 es/art/loading.py
"""
import hashlib
import json
from pathlib import Path

from PIL import Image, ImageSequence

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "structs-webapp/src/public/img/loading.gif"
OUT = ROOT / "es/public/img/loading.gif"
RECORD = Path(__file__).with_name("loading.json")

# The letters' area inside the box (x 78-95, y 12-20), with a pixel of padding.
LEFT, TOP, WIDTH, HEIGHT = 80, 14, 14, 5
# A pixel of the "s" and a pixel of the padding, read for each frame's colours.
INK_AT, PAPER_AT = (80, 14), (79, 14)

LETTERS = [
    "###....####...",
    "#..#..#.......",
    "###...#.##....",
    "#..#..#..#....",
    "###..#.###..#.",
]


def redraw(frame):
    frame = frame.convert("RGBA")
    pixels = frame.load()
    ink, paper = pixels[INK_AT], pixels[PAPER_AT]
    for y, row in enumerate(LETTERS):
        for x, char in enumerate(row):
            pixels[LEFT + x, TOP + y] = ink if char == "#" else paper
    return frame


def main():
    source = Image.open(SOURCE)
    durations, frames = [], []
    for frame in ImageSequence.Iterator(source):
        durations.append(frame.info.get("duration", 100))
        frames.append(redraw(frame))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    frames[0].save(
        OUT, save_all=True, append_images=frames[1:], duration=durations,
        loop=source.info.get("loop", 0), disposal=2, optimize=False,
    )
    RECORD.write_text(json.dumps({
        "public/img/loading.gif": hashlib.sha256(SOURCE.read_bytes()).hexdigest(),
    }, indent=2) + "\n")
    print(f"wrote {OUT} ({len(frames)} frames)")


if __name__ == "__main__":
    main()
