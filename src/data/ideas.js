// Each idea is a note on the brainstorm board.
// x / y: position as a percentage of the board (0-100)
// tilt:  rotation in degrees (small numbers look best)
// size:  'sm' | 'md' | 'lg'   (optional, defaults to 'md')
// Visitors can drag notes around, but their moves reset on refresh.
// To "move" a note for everyone, change x / y here and push.
export const ideas = [
  { id: 1, text: 'A tool that turns commit history into a diary', x: 6, y: 8, tilt: -3, size: 'md' },
  { id: 2, text: 'What if every project page had a "what went wrong" section?', x: 44, y: 5, tilt: 2, size: 'lg' },
  { id: 3, text: 'Pi-hole dashboard, but pretty', x: 74, y: 18, tilt: -2, size: 'sm' },
  { id: 4, text: 'Tiny games under 100 lines', x: 18, y: 42, tilt: 3, size: 'sm' },
  { id: 5, text: 'Weekly sketch of something I almost built', x: 52, y: 46, tilt: -1.5, size: 'md' },
  { id: 6, text: '???', x: 82, y: 58, tilt: 4, size: 'sm' },
  { id: 7, text: 'Write about the boring parts of side projects', x: 10, y: 72, tilt: -2, size: 'lg' },
]
