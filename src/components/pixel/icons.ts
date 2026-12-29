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
  tenants: `
.......XX.......
.......XX.......
.......XX.......
XXXXXX.XX.XXXXXX
X....X.XX.X....X
X.11.X.XX.X.--.X
X.11.X.XX.X.--.X
X....X.XX.X....X
XXXXXX.XX.XXXXXX
X....X.XX.X....X
X.11.X.XX.X.--.X
X.11.X.XX.X.--.X
X....X.XX.X....X
XXXXXX.XX.XXXXXX
.......XX.......
.......XX.......`,
  roles: `
......XXXX......
.....X.11.X.....
.....X.11.X.....
......XXXX......
.......XX.......
.......XX.......
..XXXXXXXXXXXX..
..X....XX....X..
..X....XX....X..
.XXX..XXXX..XXX.
X...XX....XX...X
X.2.XX.2..XX.2.X
X...XX....XX...X
.XXX..XXXX..XXX.
................
.---..----..---.`,
  growth: `
............uu..
...........uuuu.
..........uuuuuu
............uu..
............uu..
................
...........XXXX.
...........X..X.
......XXXX.X..X.
......X..X.X..X.
.XXXX.X..X.X..X.
.X..X.X..X.X..X.
.X..X.X..X.X..X.
.X..X.X..X.X..X.
XXXXXXXXXXXXXXXX
----------------`,
  chat: `
................
.XXXXXXXXXXXXXX.
XX............XX
X..............X
X.---------....X
X..............X
X...11..22..33.X
X...11..22..33.X
X..............X
XX............XX
.XXX..XXXXXXXXX.
...X..X.........
...X.X..........
...XX...........
...X............
................`,
  plan: `
.XXXXXXXXXXXX...
.X..........XX..
.X.11.-----.XXX.
.X.11.........X.
.X............X.
.X.22.------..X.
.X.22.........X.
.X............X.
.X.33.-----...X.
.X.33.........X.
.X............X.
.X.--------...X.
.X............X.
.X.-----......X.
.X............X.
.XXXXXXXXXXXXXX.`,
  build: `
..XXXXXXXX......
.XXXXXXXXXXX....
.XXXXXXXXXXXX...
.XXXXXXXX..XX...
.....oo.........
.....oo.........
.....oo.........
.....oo.........
.....oo......1..
.....oo....2....
.....oo.......3.
.....oo.........
XXXXXXXXXXXXXXXX
X..------------X
XXXXXXXXXXXXXXXX
..XX........XX..`,
  handover: `
.......uu.......
......uuuu......
.....uuuuuu.....
.......uu.......
.......uu.......
................
.XXXXX....XXXXX.
.X............X.
.X..--------..X.
.X............X.
.XXXXXXXXXXXXXX.
.X.....XX.....X.
.X.....XX.....X.
.X............X.
.X............X.
.XXXXXXXXXXXXXX.`,
  briefcase: `
................
.....XXXXXX.....
.....X....X.....
.....X....X.....
XXXXXXXXXXXXXXXX
X..............X
X..............X
X..............X
XXXXXX.11.XXXXXX
X.....X11X.....X
X......XX......X
X..............X
X..............X
X.------------.X
XXXXXXXXXXXXXXXX
................`,
  mail: `
................
................
XXXXXXXXXXXXXXXX
XX............XX
X.X..........X.X
X..X........X..X
X...X......X...X
X....X.11.X....X
X.....X11X.....X
X......XX......X
X..............X
X.----....----.X
X..............X
XXXXXXXXXXXXXXXX
................
................`,
  branch: `
..XXX......XXX..
.XX.XX....XX.XX.
.X.1.X....X.2.X.
.XX.XX....XX.XX.
..XXX......XXX..
...X........X...
...X........X...
...X.......XX...
...X......XX....
...XXXXXXXX.....
...X............
..XXX...........
.XX.XX..........
.X.3.X..........
.XX.XX..........
..XXX...........`,
  person: `
.....XXXXXX.....
....XX....XX....
....X......X....
....X.1..1.X....
....X......X....
....X..--..X....
....XX....XX....
.....XXXXXX.....
.......XX.......
..XXXXXXXXXXXX..
.XX....oo....XX.
XX.....oo.....XX
X......oo......X
X......oo......X
X..............X
XXXXXXXXXXXXXXXX`,
  medal: `
.XXXX......XXXX.
.X..XX....XX..X.
..X..XX..XX..X..
..XX..XXXX..XX..
...XX..XX..XX...
....XXXXXXXX....
...XX......XX...
..XX...11...XX..
..X....11....X..
..X..222222..X..
..X...2222...X..
..X...3..3...X..
..XX..3..3..XX..
...XX......XX...
....XXXXXXXX....
................`,
  cap: `
................
.......XX.......
.....XXXXXX.....
...XXXXXXXXXX...
.XXXXXXXXXXXXXX.
XXXXXXXXXXXXXXXX
.XXXXXXXXXXXXXo.
...XXXXXXXXXX.o.
...X.XXXXXX.X.o.
...X...XX...X.o.
...X........X.1.
...X........X111
...XX......XX111
....XXXXXXXX.2.2
................
................`,
  code: `
XXXXXXXXXXXXXXXX
X.o.o.o........X
XXXXXXXXXXXXXXXX
X..............X
X...XX....XX...X
X..XX......XX..X
X.XX...11...XX.X
X.X....11....X.X
X.XX..22....XX.X
X..XX.22...XX..X
X...XX....XX...X
X..............X
X.-----........X
X..............X
XXXXXXXXXXXXXXXX
................`,
} as const;

/** Small signs of the interface, 10x10. */
export const UI_ICONS = {
  check: `
..........
........oo
.......ooo
......ooo.
oo...ooo..
ooo.ooo...
.ooooo....
..ooo.....
...o......
..........`,
  arrow: `
..........
.....X....
.....XX...
.....XXX..
XXXXXXXXX.
XXXXXXXXX.
.....XXX..
.....XX...
.....X....
..........`,
  external: `
..XXXXXXXX
........XX
.......X.X
......X..X
.....X...X
....X....X
...X.....X
..X......X
.X........
X.........`,
  menu: `
..........
XXXXXXXXXX
XXXXXXXXXX
..........
XXXXXXXXXX
XXXXXXXXXX
..........
XXXXXXXXXX
XXXXXXXXXX
..........`,
  close: `
XX......XX
XXX....XXX
.XXX..XXX.
..XXXXXX..
...XXXX...
...XXXX...
..XXXXXX..
.XXX..XXX.
XXX....XXX
XX......XX`,
} as const;

export type StackIcon = keyof typeof STACK_ICONS;
export type SectionIcon = keyof typeof SECTION_ICONS;
export type UiIcon = keyof typeof UI_ICONS;
export type PixelIconName = StackIcon | SectionIcon | UiIcon;
