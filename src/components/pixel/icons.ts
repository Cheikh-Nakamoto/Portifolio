/**
 * Pixel icons, drawn by hand as text.
 *   .  empty          X  ink (currentColor)     -  dim ink
 *   o  accent         1 2 3  accent, lit in turn when the icon is animated
 *   u  accent, moves up when the icon is animated
 * Technology icons are symbols, not logos.
 */
export const STACK_ICONS = {
  java: `
...o..o...
..o..o....
...o..o...
..........
XXXXXXXX..
XXXXXXXXXX
XXXXXXXX.X
XXXXXXXXXX
.XXXXXX...
----------`,
  leaf: `
........oo
....oooooo
..oooooXoo
.oooooXoo.
.ooooXooo.
.oooXoooo.
.ooXoooo..
..Xoooo...
.X........
X.........`,
  cloudLeaf: `
...XXX....
..X...XX..
.X......X.
X........X
X...oooo.X
X..oooXo.X
.XXooXoXX.
...oXoo...
...X......
..X.......`,
  gopher: `
o........o
.XXX..XXX.
XXXXooXXXX
X..XooX..X
XXXXooXXXX
oXXXXXXXXo
ooo.XX.ooo
oooo..oooo
oooXXXXooo
.oooXXooo.`,
  glass: `
.......oo.
XXXXXXXooX
.XooooXoX.
..XoooXX..
...XooX...
....XX....
....XX....
....XX....
....XX....
..XXXXXX..`,
  arrows: `
......X...
......XX..
XXXXXXXXX.
......XX..
......X...
...o......
..oo......
.ooooooooo
..oo......
...o......`,
  blocks: `
...oooo...
...oooo...
...oooo...
....--....
..------..
..-....-..
XXXX..XXXX
XXXX..XXXX
XXXX..XXXX
XXXX..XXXX`,
  building: `
.XXXXXXXX.
.XooXX..X.
.XooXX..X.
.XXXXXXXX.
.X..XXooX.
.X..XXooX.
.XXXXXXXX.
.XooX--XX.
.XooX--XX.
XXXXXXXXXX`,
  key: `
..........
.oooo.....
oo..oo....
o....oXXXX
o....oXXXX
oo..oo.X.X
.oooo..X.X
..........
..........
..........`,
  rings: `
XXXXXXXXXX
X........X
X.------.X
X.-....-.X
X.-.oo.-.X
X.-.oo.-.X
X.-....-.X
X.------.X
X........X
XXXXXXXXXX`,
  database: `
..XXXXXX..
XXXXXXXXXX
XX......XX
XXXXXXXXXX
oooooooooo
oooooooooo
XXXXXXXXXX
X--------X
XXXXXXXXXX
..XXXXXX..`,
  bolt: `
.....ooo..
....ooo...
...ooo....
..oooooo..
....ooo...
...ooo....
..oo......
XXXXXXXXXX
XXXXXXXXXX
.XXXXXXXX.`,
  containers: `
....oo....
....oo....
.XX.XX.XX.
.XX.XX.XX.
..........
XXXXXXXXXX
XXXXXXXXXX
.XXXXXXXX.
..........
--..--..--`,
  bowtie: `
..........
XX......XX
XXXX..XXXX
XXXXooXXXX
XXXXooXXXX
XXXXooXXXX
XXXX..XXXX
XX......XX
..........
..........`,
  play: `
..XXXXXX..
.X......X.
X..oo....X
X..oooo..X
X..oooooXX
X..oooo..X
X..oo....X
X........X
.X......X.
..XXXXXX..`,
  penguin: `
...XXXX...
..XXXXXX..
..X.XX.X..
..XXooXX..
..X....X..
.XX....XX.
XXX....XXX
.XX....XX.
..X....X..
.ooo..ooo.`,
  flame: `
....o.....
...oo.....
...ooo.o..
.o.ooooo..
.oooooooo.
.oooXXooo.
.ooXXXXoo.
..oXXXXo..
..........
.XXXXXXXX.`,
  chart: `
X.......oo
X.......oo
X.....oo..
X..oo.oo..
X..oo.....
X.......X.
X.....X.X.
X.X.X.X.X.
X.........
XXXXXXXXXX`,
  typescript: `
XXXXXXXXXX
XXXXXXXXXX
XooooooXXX
XXXooXXXXX
XXXooXXXXX
XXXooXXoXX
XXXooXXXXX
XXXooXXoXX
XXXXXXXXXX
XXXXXXXXXX`,
  atom: `
.XX....XX.
X..X..X..X
X...XX...X
.X.X..X.X.
..X.oo.X..
..X.oo.X..
.X.X..X.X.
X...XX...X
X..X..X..X
.XX....XX.`,
  page: `
XXXXXXX...
X.....XX..
X.....XXX.
X...o...X.
X...oo..X.
X.ooooo.X.
X...oo..X.
X...o...X.
X.......X.
XXXXXXXXX.`,
} as const;

export const SECTION_ICONS = {
  server: `
.XXXXXXXXXXXXXX.
.X............X.
.X.----....11.X.
.X............X.
.XXXXXXXXXXXXXX.
................
.XXXXXXXXXXXXXX.
.X............X.
.X.------..22.X.
.X............X.
.XXXXXXXXXXXXXX.
................
.XXXXXXXXXXXXXX.
.X.---.....33.X.
.X............X.
.XXXXXXXXXXXXXX.`,
  api: `
................
....XXX..XXX....
...XX......XX...
...XX......XX...
...XX......XX...
...XX......XX...
..XX........XX..
XXX..1.22.3..XXX
XXX..1.22.3..XXX
..XX........XX..
...XX......XX...
...XX......XX...
...XX......XX...
...XX......XX...
....XXX..XXX....
................`,
  shield: `
.......XX.......
.....XXXXXX.....
.XXXXXX..XXXXXX.
.XX..........XX.
.XX.......33.XX.
.XX......333.XX.
.XX.....333..XX.
.XX.1..222...XX.
.XX.11222....XX.
..XX.1122...XX..
..XX..12....XX..
...XX......XX...
....XX....XX....
.....XXXXXX.....
.......XX.......
................`,
  cloud: `
......XXXX......
....XX....XX....
...XX......XXX..
..XX.........XX.
.XX....uu.....XX
XX....uuuu.....X
XX...uuuuuu....X
XX.....uu......X
.XX....uu.....XX
..XXX..uu..XXXX.
.......uu.......
................
....--------....
................
......----......
................`,
} as const;

export type StackIcon = keyof typeof STACK_ICONS;
export type SectionIcon = keyof typeof SECTION_ICONS;
export type PixelIconName = StackIcon | SectionIcon;
