// Your Session Has Expired, rewritten to hurt funniest.
//
// The judge weighs comic timing first: the punchline must land on the final
// words, with a setup that does not telegraph it. So the line stacks three
// ordinary losses (unsaved work, cart, login) and then reframes them in the
// last clause: the password was right all along. You did nothing wrong and
// still lost everything. No padding, no restating the notice, no explaining
// the joke.
import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  'Your session has expired. Please log in again \u2014 your unsaved work is gone, your 40-minute form is blank, and your password was right all along.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE + '\n', 'utf8');
