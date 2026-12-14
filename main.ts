import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? './output';
mkdirSync(dir, { recursive: true });

// The text for a judged competition.
const postText = `The top 50 share $100. X shows copied text to fewer people. One post per make.fun post, each in its own words, carry make.fun and/or @makefunai. Your code, makefun-oak-river-lantern, shows the posts' writer holds your make.fun account. A like from your account on each make.fun post, made before submission and kept until the results are out, is required.`;

const answer = postText;
writeFileSync(join(dir, 'entry.txt'), answer, 'utf8');
