// BELL DIVER  /  gpt-6.3-astra
// 160 BPM  ·  F# minor  ·  18 x 8 bars  ·  3:36
// One cycle is a bar. All the sounds, including the kit, are synthesized.

setcpm(160 / 4)

// The kit. Each digit is the force of one hit, from 1 to 9.
// The snare has a pitched skin, a wire rattle and a slightly late reflection.
const hits = (...bars) => cat(...bars.map(bar =>
  mini(bar.replaceAll(' ', '').replaceAll('.', '~').split('').join(' '))
)).div(9).velocity()

const foot = p => p.s("sbd").freq(49).penv(32).pdecay(.31)
  .decay(.34).lpf(5200).gain(.51)

const snare = p => stack(
  p.s("sine").freq(188).penv(12).pdecay(.028).decay(.12).release(.04).gain(.85),
  p.s("white").hpf(1250).lpf(9800).decay(.13).release(.05).gain(.86),
  p.late(1/128).s("white").bpf(2100).decay(.055).pan(.58).gain(.64)
).room(.16).roomsize(.68).orbit(2)

const ticks = p => p.s("white").hpf(7400).decay(.038)
  .pan(".38 .61 .43 .63").gain(.4).swingBy(1/10, 8)
const wash = p => p.s("white").hpf(5700).bpf(9200).decay(.21)
  .release(.13).gain(.48).pan(.34).room(.19).orbit(2)
const rim = p => p.s("sine").freq(510).fm(2.3).fmh(1.63)
  .decay(.044).pan(.72).room(.28).orbit(2).gain(.47)

const halftime = stack(
  foot(hits('9... ..6. .... ..7.', '9... .... ..8. .6..',
            '9..6 .... .... .7..', '9... ..7. .... ....')),
  snare(hits('.... .... 9... .2..', '.... ..2. 9... ...3',
             '.... .... 9... ..2.', '.... .3.. 9..4 ..6.')),
  ticks(hits('..6. 2.63 ..7. ..52', '3.6. ..5. ..62 .4..')),
  rim(hits('.... .4.. ..5. ....', '...3 .... .... ..5.'))
)

const running = stack(
  foot(hits('9... .... ..9. ....', '9... ..8. ..7. ....',
            '9..6 .... ..9. ....', '9... ..7. .8.. ..6.')),
  snare(hits('.... 9..3 .2.. 9...', '.... 9... .3.. 9..3',
             '.... 9..4 .... 9.3.', '..3. 9... ...3 9...')),
  ticks(hits('5.83 4.73 5.83 4.72', '5.63 3.85 .462 5.83',
             '6.83 .482 6.73 4.82', '5.82 3.62 6.73 .563')),
  wash(hits('.... ..5. .... ....', '.... .... .... ..6.')),
  rim(hits('.... .... ...5 ....', '...4 .... .... .3..'))
)

// Displace the backbeat, then let the last two beats spill over into a roll.
const cutup = stack(
  foot(hits('9... ..7. 8... ....', '9..7 .... ..9. ....',
            '9... .6.. 8..8 ....', '9... ..8. .... .7..')),
  snare(hits('.... 9..4 ..3. 9.4.', '.... 9..3 .2.. 9..6',
             '...3 9..5 ..3. ..8.', '..4. 9..3 6.48 ..67')),
  ticks(hits('8.53 .482 5.7. 3.72', '5.72 5.73 ..85 3.6.',
             '8.42 ..73 4.72 5.8.', '5.73 2.83 .65. ....')),
  wash(hits('..6. .... .... ....', '.... ..6. .... ....')),
  rim(hits('.... .... .4.. ....', '.... .5.. .... .4..'))
)

// Four-note voicings leave the bass free to change the root.
const home = cat(
  "[a3,c#4,e4,g#4]", "[a3,c#4,e4,f#4]", "[a3,c#4,e4,f#4]", "[a3,d4,e4,f#4]",
  "[g#3,b3,c#4,e4]", "[a3,c#4,d4,f#4]", "[g#3,b3,c#4,f#4]", "[g#3,b3,d4,f4]"
)
const lift = cat(
  "[a3,c#4,e4,f#4]", "[g#3,b3,c#4,e4]", "[g#3,b3,e4,f#4]", "[a3,c#4,e4,f#4]",
  "[a3,c#4,e4,f#4]", "[a3,b3,d#4,f#4]", "[g#3,b3,c#4,e4]", "[g#3,b3,c#4,f4]"
)

const veil = (chords, brightness) => chords.note().s("sawtooth")
  .attack(.18).decay(.48).sustain(.63).release(.55)
  .lpf(brightness).vib(4.1).vibmod(.09).gain(.14)
  .pan("<.39 .61 .44 .55>").room(.46).roomsize(3.5).orbit(3)

const keys = chords => chords.note().s("sine").fm(1.55).fmh(2.01)
  .fmdecay(.34).fmsustain(.09).decay(.74).sustain(.09).release(.3)
  .pan(.41).gain(.28).room(.35).roomsize(3.5).orbit(3)

const offbeats = chords => keys(chords.struct(
  "<[~@3 1@2 ~@5 1@2 ~@4] [~@2 1@2 ~@3 1@2 ~@5 1@2]>"
)).lpf(1550).decay(.19).release(.085).pan(.68).gain(.2).velocity(".86 1 .88 .71")

// The two bass voices share their attacks. The upper voice carries the growl.
// MIDI roots: 30 = F#1, 28 = E1, 26 = D1, 25 = C#1.
const low = (line, bite) => stack(
  line.note().s("sine").attack(.008).decay(.17).sustain(.79)
    .release(.032).fm(.34).fmh(1).gain(.87),
  line.add(12).note().s("sawtooth").attack(.006).decay(.12).sustain(.48)
    .release(.047).lpf(bite).lpenv(1.8).lpdecay(.12).lpq(3).gain(.41)
    .velocity("1 .78 .96 .86")
).clip(.94)

const dive = cat(
  "~ 30@6 ~ 37@2 ~ 30@4 42", "~ 28@5 ~ 28@3 ~ 40@2 28@3",
  "~ 26@6 33@3 ~ 26@4 28", "~ 26@5 ~ 38@2 ~ 33@3 ~@3",
  "~ 25@6 ~ 37@2 ~ 25@3 28@2", "~ 35@5 ~ 35@3 ~ 30@3 33@2",
  "~ 28@5 35@2 40@2 ~ 28@5", "~ 25@5 ~ 37@2 ~ 25@3 ~@3"
)
const climb = cat(
  "~ 26@6 ~ 33@2 ~ 38@3 33@2", "~ 25@5 ~ 32@3 ~ 37@5",
  "~ 28@6 35@3 ~ 28@4 40", "~ 30@5 ~ 37@3 ~ 42@2 30@3",
  "~ 26@7 38@2 ~ 26@3 28@2", "~ 35@5 ~ 30@3 ~ 35@5",
  "~ 25@6 ~ 32@2 ~ 37@5", "~ 25@5 ~ 32@3 ~ 25@2 ~@3"
)

// A five-note fall with a catch on the last note. The echo is a dotted eighth.
const signal = cat(
  "c#5@3 a4@2 g#4@3 ~ e4@2 f#4@5", "~@6 c#4@2 e4@3 g#4@2 a4@3",
  "c#5@3 a4@2 g#4@3 ~ e4@2 d4@5", "~@8 e4@3 f#4@2 a4@3",
  "e5@3 c#5@2 b4@3 ~@2 a4@6", "~@3 f#4@3 a4@2 c#5@3 d5@5",
  "b4@3 g#4@2 f#4@3 ~ e4@2 b4@5", "g#4@6 f4@2 ~@3 c#4@5"
)
const bell = line => line.note().s("sine").fm(2.45).fmh(3.007)
  .fmdecay(.24).fmsustain(.065).attack(.002).decay(.39)
  .sustain(.23).release(.27).gain(.66).pan(.54).vib(5.2).vibmod(.08)
  .velocity("1 .87 .96 .91").delay(.24).delaytime(3/16 * 1.5).delayfeedback(.33)
  .room(.39).roomsize(3.5).orbit(3)

// A more vocal answer. Scoop up to the long notes and let them breathe.
const reed = line => stack(
  line.note().s("triangle").pan(.4).fm(.76).fmh(2).fmdecay(.14).fmsustain(.38)
    .vib(4.85).vibmod(.16).gain(.69),
  line.note().s("sawtooth").pan(.62).vib(5.1).vibmod(.11)
    .lpf(1400).lpenv(1.4).lpdecay(.2).gain(.24)
).penv(.52).pattack(.052).attack(.032).decay(.19).sustain(.76)
  .release(.14).room(.31).roomsize(3.5).orbit(3)

const answer = cat(
  "~@4 a4@3 c#5@7 b4@2", "g#4@8 ~@2 e4@3 f#4@3",
  "a4@7 g#4 f#4@5 e4@3", "d4@10 ~@2 f#4@2 a4@2",
  "b4@3 c#5@9 ~@4", "d5@5 c#5@2 a4@3 f#4@6",
  "e4@3 g#4@5 b4@4 e5@4", "d5@6 c#5@2 g#4@5 ~@3"
)
const skyline = cat(
  "f#4@3 a4@3 e5@10", "c#5@7 b4@3 g#4@4 ~@2",
  "b4@3 c#5@3 b4@4 f#4@2 g#4@4", "a4@8 ~@3 e4@2 f#4@3",
  "a4@3 c#5@3 f#5@8 e5@2", "d#5@6 b4@4 f#4@2 a4@4",
  "g#4@6 e4@2 c#4@3 e4@5", "f4@6 g#4@3 c#5@4 ~@3"
)
const crest = cat(
  "a4@3 c#5@3 e5@6 f#5@4", "e5@7 c#5@3 b4@4 ~@2",
  "g#4@3 b4@3 f#5@4 e5@2 b4@4", "c#5@8 ~@3 a4@2 c#5@3",
  "e5@3 f#5@3 a5@6 g#5@2 f#5@2", "f#5@3 d#5@3 b4@4 a4@2 b4@4",
  "c#5@6 b4@2 g#4@3 e4@5", "g#4@3 b4@3 c#5@3 f5@4 ~@3"
)

// Leave holes for the answer, with little flashes on the opposite side.
const glints = line => line.note().s("sine").fm(1.1).fmh(4.015).fmdecay(.09)
  .decay(.115).release(.09).pan(".23 .78 .33 .74").gain(.35)
  .delay(.31).delaytime(3/16 * 1.5).delayfeedback(.33).room(.5).roomsize(3.5).orbit(3)

const spray = glints(cat(
  "c#5@3 a4@2 g#4@3 ~@8", "~@8 e5@3 c#5@2 a4@3",
  "~@5 c#5@3 ~@5 e5@3", "a4 e5 [c#5 a4] ~",
  "~@8 g#5@3 e5@2 c#5@3", "~@6 a4@2 d5@2 ~@6",
  "~@6 b4@2 e5@2 ~@6", "~@8 f5 d5 c#5 ~@5"
))

const lace = glints(cat(
  "a4 c#5 f#5 ~ e5 c#5 a4 ~", "g#4 b4 e5 ~ c#5 b4 g#4 b4",
  "b4 e5 g#5 ~ f#5 e5 b4 ~", "a4 c#5 e5 ~ c#5 a4 [g#4 a4] c#5",
  "a4 c#5 f#5 ~ a5 f#5 e5 ~", "b4 d#5 f#5 ~ a5 f#5 d#5 b4",
  "g#4 c#5 e5 ~ g#5 e5 c#5 ~", "g#4 b4 c#5 f5 g#5 ~ ~ ~"
)).gain(.24)

const flare = s("white").attack(.002).decay(.72).hpf(6100).gain(.31)
  .pan(.67).room(.44).roomsize(3.5).orbit(3)
const swell = s("white").attack(1.48).release(.055).hpf(2200)
  .lpf(560).lpenv(4.4).lpattack(1.48).gain(.37).room(.26).orbit(3)
const downbeat = arrange([1, flare], [7, silence])
const inhale = arrange([7, silence], [1, swell])

const surface = cat(
  "c#5@3 a4@2 g#4@3 ~@8", "~@2 e4@3 f#4@7 ~@4",
  "~", "~@8 e4@3 f#4@2 a4@3",
  "e5@3 c#5@2 b4@3 ~@8", "~@3 f#4@3 a4@2 ~@8",
  "b4@3 g#4@2 f#4@3 ~@8", "~@8 f4@2 g#4@3 c#5@3"
)
const roots = cat("30", "28", "26", "26", "25", "35", "28", "25")
const deep = line => line.note().s("triangle").lpf(165)
  .attack(.085).decay(.72).sustain(.6).release(.25).gain(.61).clip(.85)

const opening = stack(
  bell(surface).gain(.49), veil(home, 620),
  arrange([2, silence], [6, deep(roots.early(2).add(12))]),
  arrange([4, silence], [4, ticks(hits('..3. .... ..4. ...2', '..4. ..2. ..5. .3..'))]),
  inhale
)

const entry = stack(halftime, deep(roots), keys(home), reed(answer).postgain(.75), spray, inhale)
const charge = stack(running, low(dive, 360), offbeats(home), veil(home, 980), bell(signal), downbeat)
const reply = stack(cutup, low(dive, 480), offbeats(home), reed(answer), spray, inhale)
const flight = stack(running, low(climb, 410), veil(lift, 1650), reed(skyline), lace, downbeat)
const high = stack(cutup, low(climb, 550), offbeats(lift), veil(lift, 2200), reed(crest), inhale)

// At 1:12, trade the tune for a conversation between bass and tuned drums.
const trench = cat(
  "~ 30@3 ~ 42@2 ~ 30@2 ~ 37@3 40@2", "30@3 ~@3 30@2 ~ 42 40 37 ~@4",
  "~ 30@3 ~ 42@2 ~ 30@2 ~ 37@3 33@2", "35@3 ~@3 35@2 ~ 42@2 39@2 ~@3",
  "~ 30@3 ~ 42@2 ~ 30@2 ~ 37@3 40@2", "30@3 ~@3 30@2 ~ 45 44 42 ~@4",
  "~ 26@5 33@2 ~ 38@2 37@3 33@2", "25@3 ~@3 25@2 ~ 32@2 37@2 ~@3"
)
const shells = cat(
  "~@7 c#3@2 ~@5 f#3@2", "~@3 e3@2 ~@7 c#3 c#3 a2@2",
  "~@7 c#3@2 ~@7", "~@3 b2@2 ~@7 f#3 d#3 b2@2"
).note().s("sine").penv(15).pdecay(.06).fm(1.4).fmh(1.5).fmdecay(.12)
  .decay(.18).release(.06).gain(.63).pan(".28 .72").room(.32).orbit(2)

const skip = stack(
  foot(hits('9... ...6 ..8. ....', '...8 ..7. .... 8...')),
  snare(hits('.... 9... .3.. 9...', '.... 8... ..5. ..7.')),
  rim(hits('..6. .5.. 7..6 ..4.', '.6.. 5..6 ..5. .4..')),
  ticks(hits('..6. ..6. ..7. ..6.', '..6. .3.. 5.72 ..73'))
)
const sonar = glints(cat(
  "c#6 ~ ~ ~", "~", "~@3 g#5", "~",
  "e6 ~ ~ ~", "~@3 c#6", "~ f#5 ~ a5", "g#5 ~ ~ ~"
)).decay(.33).release(.4).gain(.28)

const eddy = stack(
  low(trench, "<220 290 360 460 280 430 620 860>"), sonar, shells,
  arrange([4, skip], [4, cutup])
)

// Choke the band on beat one and leave a single falling tone behind.
const plunge = stack(
  foot(hits('9... .... .... ....')), flare,
  note("c#4").s("sine").penv(12).pdecay(.49).fm(1.5).fmh(3.007)
    .fmdecay(.28).decay(.94).room(.85).roomsize(3.5).orbit(3).gain(.37),
  glints("~ [f#5 e5] c#5 a4").release(.36)
)
const vortex = arrange(
  [7, stack(cutup, low(trench, 690), bell(signal).clip(.48), shells, downbeat)],
  [1, plunge]
)

// The middle eight floats in triplets against the old pulse.
const arch = cat(
  "[a3,c#4,d4,f#4]", "[g#3,b3,c#4,e4]", "[a3,c#4,e4,f#4]", "[b3,c#4,e4,g#4]",
  "[a3,c#4,e4,g#4]", "[a3,c#4,e4,f#4]", "[a3,c#4,d4,f#4]", "[g#3,b3,d4,f4]"
)
const pillars = cat("35", "25", "26", "28", "30", "28", "26", "25")
const current = cat(
  "b2 [f#3 a3 c#4] [d4 ~ f#4] [a4 f#4 c#4]",
  "c#3 [g#3 b3 e4] [g#4 ~ e4] [b3 g#3 ~]",
  "d3 [a3 c#4 e4] [f#4 ~ a4] [c#5 a4 e4]",
  "e3 [b3 c#4 e4] [g#4 ~ b4] [g#4 e4 b3]",
  "f#3 [c#4 e4 g#4] [a4 ~ c#5] [e5 c#5 a4]",
  "e3 [a3 c#4 e4] [f#4 ~ a4] [c#5 a4 e4]",
  "d3 [a3 c#4 d4] [f#4 ~ a4] [f#4 d4 c#4]",
  "c#3 [g#3 b3 d4] [f4 ~ g#4] [b4 ~ ~]"
)
const piano = current.note().s("sine").fm(1.58).fmh(1.998).fmdecay(.22)
  .decay(.6).release(.38).gain(.48).velocity("1 [.69 .55 .79] [.87 .6 .73] [.8 .62 .48]")
  .pan(".4 .31 .56 .67").room(.42).roomsize(3.5).orbit(3)

const hymn = cat(
  "f#4@10 ~@2 a4@4", "g#4@10 e4@6", "a4@8 e4@4 f#4@4", "g#4@8 ~@2 e4@3 b4@3",
  "c#5@10 b4@2 a4@4", "e5@8 c#5@6 b4@2", "a4@6 f#4@5 e4@5", "f4@8 ~@4 c#4@4"
)
const waiting = stack(
  piano, veil(arch, 710).gain(.11), deep(pillars).gain(.45),
  bell(cat("~", "~@3 e5", "c#5 ~ ~ ~", "~", "~", "~@3 f#5", "e5 ~ ~ ~", "~")).gain(.34)
)
const returnPulse = stack(
  piano.gain(.34), reed(hymn).postgain(.82), deep(pillars),
  arrange([4, stack(foot(hits('7... .... .... ....')), rim(hits('.... .... 5... ...3')))],
          [4, halftime]), inhale
)

const climbRoll = snare(hits(
  '.... .... 4... ....', '.... 3... 5... ....',
  '.... 5... 6... ..3.', '4... 5... 6... 7...',
  '5.4. 6.4. 6.5. 7.5.', '6.5. 7.5. 7.6. 8.6.',
  '6575 6575 7686 8798', '9... .... .... ....'
)).postgain(.79)
const held = cat(
  "[a3,d4,e4,f#4]", "[g#3,c#4,e4,g#4]", "[a3,b3,d4,f#4]", "[g#3,b3,c#4,e4]",
  "[a3,c#4,e4,f#4]", "[a3,b3,d#4,f#4]", "[g#3,b3,c#4,f#4]", "[g#3,b3,d4,f4] ~ ~ ~"
)
const tension = stack(
  climbRoll, veil(held, "<700 920 1170 1420 1850 2200 3100 4000>"),
  deep(cat("26", "25", "35", "25", "26", "35", "25", "25 ~ ~ ~")),
  glints(cat(
    "f#4 ~ c#5 ~", "e4 ~ b4 ~", "d4 f#4 a4 c#5", "e4 g#4 b4 e5",
    "f#4 a4 c#5 e5 f#5 e5 c#5 a4", "f#4 a4 b4 d#5 f#5 d#5 b4 a4",
    "[g#4 b4 c#5] [f#5 c#5 b4] [g#4 b4 c#5] [f#5 g#5 b5]", "~"
  )),
  arrange([6, silence], [1, swell], [1, bell("c#5@3 a4@2 g#4@3 ~@8")])
)

// New footwork for the return. Three fast snare strokes pull the beat around.
const rush = stack(
  foot(hits('9... ...7 ..9. ....', '9..5 ..8. .7.. ....',
            '9... ..8. ..9. ....', '9... .7.. 9... ....')),
  snare(hits('.... 9..3 .4.. 9..3', '.... 9..5 ...3 9...',
             '.... 9.3. .4.. 9.5.', '...4 9..3 ..7. ....')),
  snare(velocity("<~ ~ ~ [~ ~ ~ [1 0.52 0.84]]>")),
  ticks(hits('7.63 .482 637. 3.72', '6.82 ..74 6.72 .573')),
  wash(hits('..6. .... .... ..5.', '.... ..5. .... ....')),
  rim(hits('.... .... ...6 .4..', '...5 .... ..4. ....'))
)
const ride = hits('7... 5.3. 7... 5.4.', '7... 5.4. 7.3. 5.4.')
  .s("sine").freq(3680).fm(3.4).fmh(1.414).hpf(5400)
  .decay(.22).release(.11).pan(.73).gain(.22).room(.18).orbit(2)

const soar = cat(
  "f#4@3 a4@2 c#5@3 ~ e5@2 f#5@5", "~@4 e5@3 c#5@3 b4@3 g#4@3",
  "b4@3 g#4@2 f#4@3 ~ e4@2 g#4@5", "a4@6 c#5@2 ~@3 e5@2 c#5@3",
  "f#5@3 e5@2 c#5@3 ~ a4@2 f#4@5", "d#5@3 b4@3 a4@2 ~@3 f#4@2 a4@3",
  "g#4@3 e4@2 c#4@3 ~ e4@2 g#4@5", "b4@6 g#4@2 f4@3 g#4@2 c#5@3"
)
const updraft = stack(
  rush, low(climb, 610), veil(lift, 2300), downbeat,
  bell(soar), reed(soar).postgain(.63), arrange([4, silence], [4, ride])
)

// Invert the contour and let the last two notes climb past the octave.
const mirror = cat(
  "f#4@3 a4@2 b4@3 ~ c#5@2 e5@5", "c#5@6 ~@2 a4@3 g#4@2 e4@3",
  "d4@3 f#4@2 a4@3 ~ c#5@2 e5@5", "f#5@5 e5@3 d5@3 a4@5",
  "e4@3 g#4@2 b4@3 ~ c#5@2 e5@5", "d5@3 c#5@2 a4@3 ~ f#4@2 d4@5",
  "e4@3 g#4@2 b4@3 ~ c#5@2 e5@5", "g#5@5 f5@3 c#5@3 ~@5"
)
const reflection = stack(
  cutup, low(dive, 470), offbeats(home), reed(mirror),
  bell(surface).gain(.44).pan(.67), inhale
)

// Four kicks to the bar, then snap straight back into the broken rhythm.
const pulse = stack(
  foot(hits('9... 8... 9... 8...')),
  snare(hits('.... 8... ...3 8...', '.... 8..3 .4.. 8...')),
  wash(hits('..7. ..6. ..7. ..6.')),
  ticks(hits('5.43 ..6. 5.63 .472'))
)
const pivot = cat(
  "[g#3,b3,c#4,e4]", "[a3,b3,d#4,f#4]", "[a3,c#4,e4,g#4]", "[b3,d#4,f#4,g#4]",
  "[a3,c#4,e4,f#4]", "[a3,c#4,d4,f#4]", "[g#3,b3,c#4,f#4]", "[g#3,b3,d4,f4]"
)
const pivotBass = cat(
  "[~ 33] [~ 33] [~ 40] [~ 33]", "[~ 35] [~ 35] [~ 42] [~ 35]",
  "[~ 30] [~ 30] [~ 37] [~ 30]", "[~ 32] [~ 32] [~ 44] [~ 32]",
  "~ 26@6 ~ 33@2 ~ 38@3 33@2", "~ 35@5 ~ 30@3 ~ 35@5",
  "~ 25@6 ~ 32@2 ~ 37@5", "~ 25@6 ~@9"
)
const turn = stack(
  arrange([4, pulse], [3, rush], [1, snare(hits('9..5 ..7. 9... ....'))]),
  low(pivotBass, "<340 420 560 790 620 520 470 330>"), offbeats(pivot),
  glints(cat(
    "c#5@3 e5@3 b4@2 ~@3 g#4@2 b4@3", "d#5@3 f#5@3 a4@2 ~@3 b4@2 d#5@3",
    "e5@3 g#5@3 c#5@2 ~@3 a4@2 c#5@3", "f#5@3 b5@3 d#5@2 ~@3 b4@2 f#5@3",
    "[a5 f#5 e5] [c#5 a4 f#4] ~ e5", "[f#5 d5 c#5] [a4 f#4 d4] ~ a4",
    "[g#4 b4 c#5] [f#5 g#5 b5] [g#5 f#5 c#5] b4", "g#4 f4 ~ ~"
  )).gain(.49), downbeat, inhale
)

// Two parts from the first climb now sound together.
const summit = stack(
  rush, ride, low(climb, 650), veil(lift, 2550), downbeat,
  reed(crest), bell(skyline).gain(.46).pan(.64), lace.gain(.18)
)
const descant = cat(
  "a4@8 ~@3 c#5@5", "e5@6 c#5@3 b4@3 a4@4",
  "f#4@8 ~@3 a4@5", "f#5@7 e5@3 d5@3 c#5@3",
  "c#5@8 ~@2 e5@6", "f#5@5 e5@3 d5@3 a4@5",
  "g#4@8 ~@3 e5@5", "d5@6 c#5@2 b4@3 g#4@5"
)
const lastCall = stack(
  arrange([4, cutup], [3, running], [1, halftime]),
  low(dive, "<610 550 480 420 360 300 250 180>"), veil(home, 1450),
  bell(signal), reed(descant).postgain(.84), downbeat
)

// The opening figure takes twice as long to fall. Let the last F# ring.
const shallows = stack(
  arrange([4, halftime], [2, skip.lpf(1600)], [2, silence]),
  deep(pillars), piano.gain(.35), reed(hymn).postgain(.67),
  bell(cat("~", "~", "c#5 ~ ~ ~", "b4 ~ ~ ~", "a4 ~ ~ ~", "g#4 ~ ~ ~", "f#4 ~ ~ ~", "f4 ~ ~ ~"))
    .gain(.36).pan(.69)
)
const shore = stack(
  keys(cat("[a3,c#4,e4,g#4]", "~", "[a3,d4,e4,f#4]", "~",
           "[a3,c#4,d4,f#4]", "[g#3,b3,c#4,f4]", "[a3,c#4,f#4,g#4]", "~"))
    .decay(1.18).release(.82).gain(.25),
  deep(cat("30", "28", "26", "~", "35", "25", "30", "~")).gain(.47),
  bell(cat(
    "c#5@3 a4@2 g#4@3", "~ e4@2 f#4@5", "~", "~@5 e4 f#4 a4",
    "c#5@3 a4@2 f#4@3", "g#4@3 f4@2 c#4@3", "f#4", "~"
  )).gain(.43).release(.63)
)

const sections = [
  opening, entry, charge, reply, flight, high,  // 0:00
  eddy, vortex, waiting, returnPulse, tension,  // 1:12
  updraft, reflection, turn, summit, lastCall,  // 2:12
  shallows, shore                               // 3:12
]

// Restart even the phrases that were cut short for a fill.
arrange(...sections.map(part => [8, part]))
  .ribbon(0, sections.length * 8)
  .mul(gain(.8))
