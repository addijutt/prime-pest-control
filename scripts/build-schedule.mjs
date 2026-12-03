// Builds the posting schedule folder (30 Nov to 18 Dec 2026) on the Desktop.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire('d:/desk/prime-pest-control/package.json');
const sharp = require('sharp');

const ROOT = 'd:/desk/prime-pest-control';
const OUT = `${ROOT}/social/out`;
const L = `${OUT}/Prime-Social-Launch-Pack`;
const DEST = 'C:/Users/SHAAH/Desktop/Prime-Schedule-30Nov-18Dec';
const WA = 'https://wa.me/971553045256';

const story = (name, img, l1, l2) => {
  const out = `${OUT}/story-${name}.png`;
  execFileSync('node', [`${ROOT}/scripts/render-social.mjs`, `${ROOT}/social/story-share.html`, out, '1080', '1920',
    `img=${encodeURIComponent(img)}&l1=${encodeURIComponent(l1)}&l2=${encodeURIComponent(l2)}&tag=New%20post`], { stdio: 'ignore' });
  return out;
};
const slides = (prefix, n) => Array.from({ length: n }, (_, k) => [`${OUT}/${prefix}-${k + 1}.png`, `slide-${k + 1}.png`]);

const P = [
  { id: '01', day: 'Mon 30 Nov', time: '7:30 pm', name: 'Pigeon-before-after', type: 'Feed post (single image)',
    files: [[`${L}/03_Pigeon-before-after/03a_pigeon_feed.png`, 'feed.png'], [`${L}/03_Pigeon-before-after/03b_pigeon_story.png`, 'story_1080x1920.png']],
    location: 'Dubai Marina', pin: 'YES. After posting, pin it (3rd pinned post next to the two already pinned).',
    alt: 'Before and after of a Dubai tower balcony: pigeon droppings on the floor, then clean with a near-invisible bird net.',
    caption: `Pigeons on the balcony again?

Once a pair finds a quiet corner, they come back every single day. In a few weeks you have droppings on the railing and a balcony you can't use.

What works in Dubai towers: we clean and disinfect, remove the nest, then close the open side with a fine net you barely see from inside. Your view stays, the pigeons don't. Long-term guarantee on the installation.

Send us a photo of your balcony on WhatsApp and we'll tell you what it needs and the price.
📲 055 304 5256`,
    tags: '#DubaiPigeonControl #BirdNettingDubai #DubaiMarina #JLT #DubaiApartments #PestControlDubai #PrimePestControl',
    fbTags: '#PigeonControl #BirdNettingDubai #DubaiMarina',
    storyText: 'Story: add a "Link" sticker to ' + WA + ' with the text "Free quote".' },

  { id: '02', day: 'Tue 1 Dec', time: '11:00 am', name: 'GOOGLE-Pigeon-netting', type: 'Google Business Profile update (not Instagram/Facebook)', gbp: true,
    files: [[`${OUT}/pigeon-v1-square.png`, 'google-photo.png']],
    caption: `Pigeons nesting on your balcony? We clean the droppings, remove the nest and fit a fine bird net that keeps your view. Long-term guarantee on the installation. Free quote from a photo on WhatsApp: 055 304 5256.`,
    button: 'Learn more: https://www.primepestcontrol.ae/pigeon-control-dubai?utm_source=gbp&utm_medium=organic&utm_campaign=post-pigeons' },

  { id: '03', day: 'Tue 1 Dec', time: '7:30 pm', name: 'Most-wanted-carousel', type: 'Carousel (4 slides, keep the order)',
    files: [[`${L}/04_Most-wanted-carousel/slide-1_cockroach.png`, 'slide-1.png'], [`${L}/04_Most-wanted-carousel/slide-2_bedbug.png`, 'slide-2.png'],
      [`${L}/04_Most-wanted-carousel/slide-3_termite.png`, 'slide-3.png'], [`${L}/04_Most-wanted-carousel/slide-4_pigeon.png`, 'slide-4.png']],
    story: ['mostwanted', 'out/Prime-Social-Launch-Pack/04_Most-wanted-carousel/slide-1_cockroach.png', "Dubai's most wanted.", '4 suspects inside'],
    location: 'Dubai, United Arab Emirates',
    alt: 'Wanted posters for a German cockroach, a bed bug, a subterranean termite and a feral pigeon, each against a height chart.',
    caption: `Dubai's most wanted. 🕵️ Swipe through the line-up.

1. German cockroach: last seen behind the fridge
2. Bed bug: last seen in a mattress seam
3. Subterranean termite: last seen inside a door frame
4. Feral pigeon: last seen on your balcony, every morning

Seen any of them? Send us a photo on WhatsApp. We'll tell you what it is and how we deal with it.
📲 055 304 5256`,
    tags: '#PestControlDubai #CockroachControl #BedBugsDubai #TermiteControl #PigeonControl #Dubai #PrimePestControl',
    fbTags: '#PestControlDubai #Dubai #PrimePestControl',
    storyText: 'Story: add a "Quiz" sticker: "Which one have you seen at home?" Cockroach / Bed bug / Termite / Pigeon.' },

  { id: '04', day: 'Wed 2 Dec', time: '10:00 am', name: 'UAE-National-Day', type: 'Feed post (single image). MORNING post',
    files: [[`${OUT}/nd-home-feed.png`, 'feed.png'], [`${OUT}/nd-home-story.png`, 'story_1080x1920.png']],
    location: 'Dubai, United Arab Emirates',
    alt: 'A modern Dubai villa at blue hour with a large UAE flag on the balcony and the words Eid Al Etihad Mubarak.',
    caption: `Eid Al Etihad Mubarak 🇦🇪

55 years of a nation that so many families proudly call home. From our family to every home in the UAE, happy National Day.

عيد اتحاد سعيد`,
    tags: '#EidAlEtihad #UAENationalDay #UAE55 #YearOfFamily #Dubai #PrimePestControl',
    fbTags: '#EidAlEtihad #UAENationalDay #UAE55',
    storyText: 'Story: no sales sticker today. Optionally add the UAE flag GIF sticker.',
    note: 'Greeting only. Do not add prices or "book now" today.' },

  { id: '05', day: 'Thu 3 Dec', time: '7:30 pm', name: 'Team', type: 'Feed post (single image)',
    files: [[`${L}/05_Team/05_team_feed.png`, 'feed.png']],
    story: ['team', 'out/Prime-Social-Launch-Pack/05_Team/05_team_feed.png', 'Trained. Uniformed.', 'On their way.'],
    location: 'Dubai, United Arab Emirates',
    alt: 'Two Prime Pest Control technicians in black and green uniforms checking a tablet before a job in Dubai.',
    caption: `Uniformed, trained and Dubai Municipality approved.

When you book Prime Pest Control, a technician in uniform arrives with the right kit for the job: odourless gel, approved products and a clear plan before anything starts.

Send us a photo on WhatsApp and get a price in minutes.
📲 055 304 5256`,
    tags: '#PestControlDubai #DubaiHome #DubaiVilla #DubaiApartments #PrimePestControl',
    fbTags: '#PestControlDubai #DubaiHome #PrimePestControl',
    storyText: 'Story: add a "Link" sticker to ' + WA + ' with the text "WhatsApp us".' },

  { id: '06', day: 'Fri 4 Dec', time: '7:30 pm', name: 'Pigeon-REEL', type: 'Reel (vertical video, 21.5 seconds, 60 fps, own soft music)',
    // Built with: node scripts/make-reel.mjs social/reel-pigeon.html social/out/reel-pigeon-silent.mp4, then
    // node scripts/make-music.mjs social/out/reel-pigeon-music.wav 21.5 "13.9:whoosh,15:bell" and ffmpeg to join them (see CLAUDE.md)
    files: [[`${OUT}/reel-pigeon-music.mp4`, 'reel_1080x1920.mp4'], [`${OUT}/reel-pigeon-silent.mp4`, 'reel_no-music.mp4'], [`${OUT}/reel-cover/t17.60.jpg`, 'cover_after.jpg'], [`${OUT}/reel-cover/t2.90.jpg`, 'cover_hook.jpg']],
    location: 'Dubai, United Arab Emirates',
    alt: 'Short video: a Dubai balcony with pigeon droppings, twigs and a pigeon on the rail, then a fine net goes up and the same balcony is clean.',
    caption: `Pigeons moved in. Rent-free. 🕊️

3 signs they are settling on your balcony:
1. Droppings on the rail
2. Twigs behind the planters (a nest is next)
3. The same birds every morning

The fix: clean and disinfect, then a fine net from ceiling to rail. You keep the view, they lose the spot. Long-term guarantee on the installation.

Spotted 2 of the 3? Send us a balcony photo on WhatsApp and get the price in minutes.
📲 055 304 5256

How many pigeons visit your balcony? Tell us below 👇`,
    tags: '#BirdNettingDubai #PigeonControl #DubaiBalcony #DubaiApartments #PrimePestControl',
    fbTags: '#BirdNettingDubai #PigeonControl #Dubai',
    storyText: 'Story: post the same video to your story (it is already story size).',
    note: 'SOUND: the Reel already has our own soft music (no copyright problem). Optional: post reel_no-music.mp4 and add an Instagram trending sound instead. COVER: choose cover_after.jpg ("Same view. Zero pigeons.") from the camera roll. Tick "Also share to Facebook".' },

  { id: '07', day: 'Sat 5 Dec', time: '7:30 pm', name: 'Handled', type: 'Feed post (single image)',
    files: [[`${L}/06_Handled/06_handled_feed.png`, 'feed.png'], [`${L}/06_Handled/06_handled_story.png`, 'story_1080x1920.png']],
    location: 'Dubai, United Arab Emirates',
    alt: 'Green post: Cockroaches, Bed bugs, Termites, Pigeons crossed out, then the word Handled.',
    caption: `Cockroaches. Bed bugs. Termites. Pigeons.
Handled.

Pest and bird control for apartments, villas, hotels and restaurants across Dubai. Dubai Municipality approved, open 24/7.
📲 WhatsApp 055 304 5256`,
    tags: '#PestControlDubai #BirdControlDubai #Dubai #DubaiVilla #PrimePestControl',
    fbTags: '#PestControlDubai #BirdControlDubai #Dubai',
    storyText: 'Story: add a "Link" sticker to ' + WA + ' with the text "Get a price".' },

  { id: '08', day: 'Mon 7 Dec', time: '7:30 pm', name: 'Bed-bugs-after-a-trip', type: 'Carousel (7 slides, keep the order)',
    files: slides('tips-bedbugs', 7), story: ['bedbugs', 'out/tips-bedbugs-1.png', '5 signs of bed bugs', 'after a trip'],
    location: 'Dubai, United Arab Emirates',
    alt: 'Carousel: suitcase on a hotel bed, then photos of bed bug bites, rusty spots on a mattress seam, shed skins and a bed bug next to an apple seed.',
    caption: `Back from a trip and waking up with itchy bites?

Bed bugs travel in suitcases. It has nothing to do with how clean your home is. Swipe for the 5 signs to check.

Found one? Don't spray it yourself, because it pushes them into other rooms. Send us a photo on WhatsApp and we'll tell you what it is.
📲 055 304 5256

Save this for your next trip 🔖`,
    tags: '#BedBugsDubai #BedBugTreatment #DubaiLife #DubaiApartments #TravelTips #PestControlDubai',
    fbTags: '#BedBugsDubai #TravelTips #Dubai',
    storyText: 'Story: add a "Poll" sticker: "Do you check the hotel mattress?" Always / Never.' },

  { id: '09', day: 'Tue 8 Dec', time: '11:00 am', name: 'GOOGLE-Cockroach-treatment', type: 'Google Business Profile update (not Instagram/Facebook)', gbp: true,
    gbpImg: `${ROOT}/public/assets/img/jobs/cockroach-control-dubai-intro.webp`,
    caption: `Cockroaches in the kitchen? We treat with gel bait in hinges, cracks and behind appliances so it reaches the nest. Most homes need one visit and you can usually stay at home. Free quote on WhatsApp: 055 304 5256.`,
    button: 'Learn more: https://www.primepestcontrol.ae/cockroach-control-dubai?utm_source=gbp&utm_medium=organic&utm_campaign=post-cockroach' },

  { id: '10', day: 'Wed 9 Dec', time: '7:30 pm', name: 'Cockroach-myth', type: 'Carousel (4 slides, keep the order)',
    files: slides('tips-cockroach', 4), story: ['cockroach', 'out/tips-cockroach-1.png', 'Myth or fact?', 'Swipe the post'],
    location: 'Jumeirah Village Circle (JVC)',
    alt: 'Carousel: the myth "Spraying gets rid of cockroaches", the fact that spray only kills the ones you see, and gel bait applied by a stove.',
    caption: `Sprayed the kitchen and the cockroaches came back a week later?

That's normal. A spray kills the ones it touches and pushes the rest deeper into the walls, and in towers, next door.

What works is gel bait in the hinges, cracks and behind the appliances. Cockroaches eat it, go back to the nest and pass it on, so it reaches the ones you never see. No smell, and you can usually stay at home.

Studio or 1-bedroom from AED 179. WhatsApp us a photo: 055 304 5256`,
    tags: '#CockroachControl #DubaiApartments #PestControlDubai #DubaiHome #PrimePestControl',
    fbTags: '#CockroachControl #DubaiApartments #Dubai',
    storyText: 'Story: add a "Quiz" sticker: "Does spraying get rid of cockroaches?" Yes / No (answer: No).' },

  { id: '11', day: 'Fri 11 Dec', time: '7:30 pm', name: 'Camel-spider-myth-or-fact', type: 'Carousel (4 slides, keep the order)',
    files: slides('tips-camelspider', 4), story: ['camelspider', 'out/tips-camelspider-1.png', 'Do camel spiders', 'chase you?'],
    location: 'Arabian Ranches',
    alt: 'Carousel: a small camel spider circled on a villa doorstep next to slippers, then the facts that they run to shade, are not venomous but can bite.',
    caption: `Myth or fact: camel spiders chase people? 🤔 Swipe for the answer.

They run towards shade, and if you're standing between them and the shadow, it looks like they're chasing you.

They aren't venomous, but their jaws can give a painful bite, so don't pick one up.

Seeing them in the garage or by the garden door? That usually means insects and gaps nearby. We treat the perimeter, close the gaps they use and check for scorpions at the same time.
📲 055 304 5256`,
    tags: '#CamelSpider #DubaiVilla #ArabianRanches #DamacHills #PestControlDubai #PrimePestControl',
    fbTags: '#CamelSpider #DubaiVilla #ArabianRanches',
    storyText: 'Story: add a "Poll" sticker: "Myth or fact?" Myth / Fact.' },

  { id: '12', day: 'Mon 14 Dec', time: '7:30 pm', name: 'Mosquitoes-after-rain', type: 'Carousel (7 slides, keep the order)',
    files: slides('tips-mosquito', 7), story: ['mosquito', 'out/tips-mosquito-1.png', '4 spots to check', 'after it rains'],
    location: 'Dubai Hills Estate',
    alt: 'Carousel: a villa garden after rain, then circled spots where mosquitoes breed: a plant saucer, a pool cover, an AC drip and a blocked drain.',
    caption: `Rain today, mosquitoes next week. 🦟

In Dubai's warmth, mosquitoes go from egg to biting adult in about a week, and after rain every saucer and cover holds water.

Swipe for the 4 spots to check after it rains. Five minutes now saves a month of bites.

Still getting bitten? We treat the water that can't be emptied and the shady spots where they rest.
📲 055 304 5256

Save this for the next rainy day 🔖`,
    tags: '#MosquitoControl #DubaiVilla #DubaiRain #DubaiGarden #PestControlDubai #PrimePestControl',
    fbTags: '#MosquitoControl #DubaiRain #DubaiVilla',
    storyText: 'Story: add a "Question" sticker: "Mosquitoes in your garden? Ask us".',
    note: 'If it rains in Dubai that week, move this post to the day after the rain.' },

  { id: '13', day: 'Tue 15 Dec', time: '11:00 am', name: 'GOOGLE-Mosquito-control', type: 'Google Business Profile update (not Instagram/Facebook)', gbp: true,
    gbpImg: `${ROOT}/social/assets/mos-cover.webp`,
    caption: `Mosquitoes after the rain? We treat standing water that can't be emptied and the shaded planting where adults rest, around villas and gardens across Dubai. WhatsApp 055 304 5256.`,
    button: 'Learn more: https://www.primepestcontrol.ae/mosquito-control-dubai?utm_source=gbp&utm_medium=organic&utm_campaign=post-mosquito' },

  { id: '14', day: 'Wed 16 Dec', time: '7:30 pm', name: 'Rats-in-the-ceiling', type: 'Carousel (6 slides, keep the order)',
    files: slides('tips-rats', 6), story: ['rats', 'out/tips-rats-1.png', '3 signs of rats', 'in the ceiling'],
    location: 'Dubai, United Arab Emirates',
    alt: 'Carousel: 03:00 cover, then circled rat droppings by a pasta packet, a chewed cable and greasy rub marks along a wall.',
    caption: `Scratching in the false ceiling at night?

In Dubai that's often a roof rat. Swipe for the 3 signs to check: droppings, chewed cables and dark greasy smears along the walls.

Inside homes we use traps rather than poison, because a rat that dies in a false ceiling smells for weeks. Outside we use locked bait stations and seal the gaps they use.

Found something? Send us a photo on WhatsApp.
📲 055 304 5256`,
    tags: '#RatControl #RodentControl #DubaiVilla #DubaiHome #PestControlDubai #PrimePestControl',
    fbTags: '#RatControl #DubaiVilla #DubaiHome',
    storyText: 'Story: add a "Poll" sticker: "Ever heard scratching in the ceiling?" Yes / No.' },

  { id: '15', day: 'Fri 18 Dec', time: '7:30 pm', name: 'Towers-cockroach-trail', type: 'Carousel (6 slides, keep the order: the green trail runs across them)',
    files: slides('tips-towers', 6), story: ['towers', 'out/tips-towers-1.png', 'Spotless flat.', 'Still cockroaches?'],
    location: 'Dubai Marina',
    alt: 'Carousel: a spotless Dubai Marina kitchen, then a green trail through a shared drain, a gap around a sink pipe and a garbage chute, ending in Route blocked.',
    caption: `Living in a tower and seeing cockroaches even though the flat is spotless?

It isn't about how clean you are. In towers, cockroaches move between flats through shared drains, gaps around pipes and the garbage chute. Swipe to follow the trail. 👉

We treat where they breed and how they get in, with gel baits and drain treatments that are safe in towers, and we can work with your building management on the common areas.

Studio or 1-bedroom from AED 179.
📲 055 304 5256`,
    tags: '#DubaiMarina #JLT #JBR #DubaiApartments #CockroachControl #PestControlDubai',
    fbTags: '#DubaiMarina #JLT #DubaiApartments',
    storyText: 'Story: add a "Link" sticker to ' + WA + ' with the text "Live in a tower? Ask us".' },
];

fs.rmSync(DEST, { recursive: true, force: true });
fs.mkdirSync(DEST, { recursive: true });
const rows = [];
for (const p of P) {
  const dir = `${DEST}/${p.id}_${p.day.replace(/ /g, '-')}_${p.time.replace(/[: ]/g, '-').replace('--', '-')}_${p.name}`;
  fs.mkdirSync(dir, { recursive: true });
  for (const [src, name] of p.files || []) fs.copyFileSync(src, `${dir}/${name}`);
  if (p.story) fs.copyFileSync(story(...p.story), `${dir}/story_1080x1920.png`);
  if (p.gbpImg) await sharp(p.gbpImg).resize(1200, 900, { fit: 'cover' }).jpeg({ quality: 88 }).toFile(`${dir}/google-photo.jpg`);
  let t;
  if (p.gbp) {
    t = `${p.day} · ${p.time} (Dubai time)
${p.type}

WHERE: Google Business Profile (search "Prime Pest Control" on Google while logged in > "Add update"), or the Google Maps app > Business > Updates.
Google does not let you schedule: post it on the day (set a phone reminder).

PHOTO: ${fs.readdirSync(dir).find((f) => f.startsWith('google-photo'))}

TEXT (copy between the lines)
---------------------------------------------------------------------
${p.caption}
---------------------------------------------------------------------

BUTTON: ${p.button}
`;
  } else {
    t = `${p.day} · ${p.time} (Dubai time)
${p.type}
Platforms: Instagram + Facebook (feed) and Instagram + Facebook story, then WhatsApp status.

FILES IN THIS FOLDER
${fs.readdirSync(dir).filter((f) => !f.endsWith('.txt')).map((f) => '  ' + f).join('\n')}

LOCATION TAG: ${p.location}
${p.pin ? 'PIN: ' + p.pin + '\n' : ''}
INSTAGRAM CAPTION (copy between the lines)
---------------------------------------------------------------------
${p.caption}

${p.tags}
---------------------------------------------------------------------

FACEBOOK CAPTION (same text, only 3 hashtags; Facebook does not need more)
---------------------------------------------------------------------
${p.caption}

${p.fbTags}
---------------------------------------------------------------------

ALT TEXT (Instagram: Advanced settings > Write alt text. Helps search and accessibility)
${p.alt}

STORY (Instagram + Facebook, 1080 x 1920)
  File: ${p.files?.some((f) => f[1].startsWith('reel')) ? 'reel_1080x1920.mp4' : 'story_1080x1920.png'}
  ${p.storyText}

WHATSAPP STATUS (WhatsApp Business > Updates > add status; cannot be scheduled, post it after the feed post goes live)
  File: ${p.files?.some((f) => f[1].startsWith('reel')) ? 'reel_1080x1920.mp4' : 'story_1080x1920.png'}
  Text: New post on Instagram @primepestdubai. Questions? Reply here 👇
${p.note ? '\nNOTE: ' + p.note + '\n' : ''}`;
  }
  fs.writeFileSync(`${dir}/POST-INFO.txt`, t.replace(/\n/g, '\r\n'));
  rows.push(`  ${p.id}  ${p.day.padEnd(11)} ${p.time.padEnd(9)} ${(p.gbp ? 'Google' : p.type.split(' (')[0]).padEnd(22)} ${p.name.replace(/-/g, ' ')}`);
}

// Grid preview: 3 pinned posts first, then newest first
const tile = async (src) => sharp(src).resize(300, 400, { fit: 'cover' }).toBuffer();
const pinned = [`${L}/03_Pigeon-before-after/03a_pigeon_feed.png`, `${L}/02_How-it-works/02_how-it-works_feed.png`, `${L}/01_Who-we-are/01_who-we-are_feed.png`];
const rest = [`${OUT}/tips-towers-1.png`, `${OUT}/tips-rats-1.png`, `${OUT}/tips-mosquito-1.png`, `${OUT}/tips-camelspider-1.png`, `${OUT}/tips-cockroach-1.png`,
  `${OUT}/tips-bedbugs-1.png`, `${L}/06_Handled/06_handled_feed.png`, `${L}/03_Pigeon-before-after/03b_pigeon_story.png`, `${L}/05_Team/05_team_feed.png`,
  `${OUT}/nd-home-feed.png`, `${L}/04_Most-wanted-carousel/slide-1_cockroach.png`];
const all = [...pinned, ...rest];
const comp = [];
for (let k = 0; k < all.length; k++) comp.push({ input: await tile(all[k]), left: (k % 3) * 304, top: 70 + Math.floor(k / 3) * 404 });
const rowsN = Math.ceil(all.length / 3);
const pinLabel = Buffer.from(`<svg width="908" height="70" xmlns="http://www.w3.org/2000/svg"><rect width="908" height="70" fill="#fff"/><text x="10" y="45" font-family="Arial" font-size="24" font-weight="bold" fill="#0E1A35">Top row = 3 pinned posts · then newest first (by 18 Dec)</text></svg>`);
comp.push({ input: pinLabel, left: 0, top: 0 });
await sharp({ create: { width: 908, height: 70 + rowsN * 404, channels: 3, background: '#ffffff' } }).composite(comp).jpeg({ quality: 85 }).toFile(`${DEST}/00_GRID-PREVIEW.jpg`);

const schedule = `PRIME PEST CONTROL · POSTING SCHEDULE 30 NOVEMBER TO 18 DECEMBER 2026
Instagram @primepestdubai · Facebook Prime Pest Control · WhatsApp Business · Google Business Profile
Already posted and NOT in this folder: "Who we are" (bento), "How it works" (chat), Facebook cover.
If you already posted the pigeon before/after today, skip folder 01.

ALL POSTS (Dubai time)
  #   Day         Time      Type                   Post
${rows.join('\n')}

Each folder has the images or video, a story (1080 x 1920) and POST-INFO.txt with: time, location tag,
Instagram caption + hashtags, Facebook caption, alt text, story sticker idea and WhatsApp status text.

HOW TO SCHEDULE EVERYTHING TODAY (Meta Business Suite, business.facebook.com or the Meta Business Suite app)
  1. Planner (or Content) > Create post.
  2. Tick BOTH Facebook and Instagram.
  3. Add photo/video: for carousels select all slides in order (slide-1, slide-2...).
  4. Paste the Instagram caption. Click "Customise post for Facebook and Instagram" to paste the Facebook caption separately.
  5. Instagram: Add location (the LOCATION TAG in POST-INFO) and alt text.
  6. Click the arrow next to "Publish" > Schedule > pick the day and time from POST-INFO > Schedule.
  7. Stories: Create story > tick Facebook + Instagram > add story_1080x1920.png > Schedule for 10 minutes after the post.
     (Stickers like polls and links can only be added in the Instagram app: if you want them, post the story from the phone instead.)
  8. Reel (folder 06): Create reel > add reel_1080x1920.mp4 > caption > Schedule. Add the trending sound in the Instagram app if you post from the phone.

  Not possible to schedule:
  - WhatsApp status: post it from the phone after the feed post goes live.
  - Google Business Profile updates (folders 02, 09, 13): post on the day, Tuesday mornings.

AFTER POSTING (5 minutes each evening)
  - Reply to every comment and message within the hour if you can.
  - Pin folder 01 (pigeon) on Instagram as the 3rd pinned post.
  - Never argue in comments. Move complaints to WhatsApp.
  - After every job, ask the happy customer for a Google review: https://g.page/r/CQtAAXyhoqatEBM/review

00_GRID-PREVIEW.jpg shows how the Instagram profile will look on 18 December.
`;
fs.writeFileSync(`${DEST}/00_SCHEDULE.txt`, schedule.replace(/\n/g, '\r\n'));
console.log('done', P.length);
