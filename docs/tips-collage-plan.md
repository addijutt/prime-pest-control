# Local Tips collages (area pages)

**Status (3 Dec 2026): all 22 collages done.** Every tip photo is in `public/assets/img/tips/`. To change one tip photo, replace its file and rebuild the collages that use it (mapping table below).

Each area page shows its 4 tips as a 2 x 2 collage, in the same order as the tips (`node scripts/make-tips-collage.mjs <slug> <p1> <p2> <p3> <p4>`). One photo per tip, reused on every page with that tip. Photo sources live in `public/assets/img/tips/<key>.webp` (new) or the existing page photos below.

## Photos we already have

| Tip key | Photo |
|---|---|
| rodent-bait | public/assets/img/jobs/rodent-control-intro.webp |
| door-sweep | public/assets/img/jobs/scorpion-control-dubai-signs.webp |
| termite-inspection | public/assets/img/jobs/termite-control-intro.webp |
| mattress-check | public/assets/img/jobs/bed-bug-treatment-dubai-intro.webp |
| balcony-net | public/assets/img/jobs/bird-netting-dubai-intro.webp |
| service-report | public/assets/img/jobs/commercial-pest-control-dubai-intro.webp |
| ant-bait | public/assets/img/jobs/ant-control-dubai-intro.webp |
| stock-off-floor | public/assets/img/jobs/commercial-pest-control-dubai-signs.webp |
| solar-check | public/assets/img/jobs/solar-panel-bird-proofing-dubai-signs.webp |

## Photos to make (most used first), one prompt per ChatGPT message

### 1. Cover floor drains (`drain-cover.png`, used on 9 pages)

```
Generate from scratch: Close-up of a hand closing the hinged stainless steel cover of a square floor drain in a clean, modern Dubai apartment bathroom, light porcelain floor tiles. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 2. Keep irrigation away from walls (`irrigation-away.png`, used on 7 pages)

```
Generate from scratch: Close-up of a villa garden bed: a black drip irrigation pipe running along the planting, about 50 cm away from a sand-coloured villa wall, with a dry strip of light gravel between the pipe and the wall. Bright sunshine. Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 3. Ask the building to treat garbage rooms (`garbage-room.png`, used on 5 pages)

```
Generate from scratch: A clean building garbage room in a Dubai apartment tower: large wheeled bins with closed lids, tiled walls and floor, a garbage chute door, bright light. A technician’s gloved hand sprays a fine mist along the floor edge behind a bin. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 4. Clear wood and rubble from along walls (`clear-rubble.png`, used on 4 pages)

```
Generate from scratch: A villa side passage along a sand-coloured wall: a gloved hand lifting an old piece of wood from a small pile of wood offcuts and stones against the wall, the rest of the passage clean gravel. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 5. Empty plant saucers (`plant-saucer.png`, used on 3 pages)

```
Generate from scratch: A hand tipping standing water out of a terracotta plant saucer onto gravel, the potted plant lifted aside, in a sunny villa garden. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 6. Treat the empty flat before furniture (`move-in.png`, used on 3 pages)

```
Generate from scratch: An empty, freshly painted modern Dubai apartment living room with no furniture, light floor tiles, a gloved hand spraying a fine low mist along the skirting board with a sprayer lance, city towers through the window. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 7. Run water in unused bathrooms (`run-water.png`, used on 3 pages)

```
Generate from scratch: A shower head on a hose running water straight into the floor drain of a clean, unused modern guest bathroom, porcelain tiles, nobody in the shot. Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 8. Seal cracks and gaps (`seal-cracks.png`, used on 3 pages)

```
Generate from scratch: A gloved hand with a sealant gun filling a crack where a villa garden wall meets the patio tiles, a neat fresh bead of sealant. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 9. Check beds and sofas between guests (`sofa-check.png`, used on 2 pages)

```
Generate from scratch: A gloved hand holding a small torch along the seam where a sofa seat cushion meets the frame, cushion lifted, in a modern serviced apartment living room. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 10. No rubbish outside the door overnight (`rubbish-chute.png`, used on 2 pages)

```
Generate from scratch: A hand dropping a tied white rubbish bag into the open garbage chute door in a clean, modern apartment building corridor. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 11. Food in closed containers (`sealed-food.png`, used on 2 pages)

```
Generate from scratch: A tidy kitchen or office pantry counter with dry food (rice, sugar, biscuits, cereal) in clear airtight containers with closed lids, a hand pressing a lid shut, clean surface. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 12. Balcony doors closed at dusk (`balcony-dusk.png`, used on 2 pages)

```
Generate from scratch: A hand sliding a glass balcony door shut from inside a modern apartment at dusk, the sky orange and blue over the lake and towers of Jumeirah Lake Towers outside. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 13. See a snake? Keep away, send a photo (`snake-photo.png`, used on 2 pages)

```
Generate from scratch: A hand holding a smartphone, photographing from a safe distance a snake on the edge of a villa lawn, the snake visible on the phone screen and blurred in the background, no text on the screen. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 14. Keep water features moving and clean (`water-feature.png`, used on 2 pages)

```
Generate from scratch: A clean garden water feature in a lush Dubai villa garden with water flowing and splashing, clear water in the basin, bougainvillea and palms around it, sunshine. Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 15. Watch for droppings when a plot is built (`construction-next-door.png`, used on 1 page)

```
Generate from scratch: View from a JVC townhouse garden over a low boundary wall at a construction site next door (concrete frame, scaffolding), a gloved hand pointing a torch at a small gap at the base of the garden wall. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 16. Wipe spills and keep pet bowls clean (`wipe-spills.png`, used on 1 page)

```
Generate from scratch: A hand wiping a sugary spill off a modern kitchen floor with a cloth next to a clean cat or dog food bowl. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 17. Trim planting back from walls (`trim-planting.png`, used on 1 page)

```
Generate from scratch: A gloved hand with pruning shears cutting back a leafy bush that touches a villa wall and window frame, lush garden. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 18. No food or bins on terraces overnight (`terrace-bins.png`, used on 1 page)

```
Generate from scratch: A hand closing the lid of an outdoor bin on a villa terrace with a sea view at dusk, the terrace clean with no food left out. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 19. Keep grass short (`short-grass.png`, used on 1 page)

```
Generate from scratch: A neatly mown short lawn along a townhouse garden path with a lawn mower at the edge of the photo, sunshine. Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 20. Fewer, warmer outdoor lights (`warm-lights.png`, used on 1 page)

```
Generate from scratch: A villa garden wall at dusk with one warm yellow wall light glowing softly, the garden calm, no bright white floodlights. Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 21. Check dogs for ticks after walks (`dog-tick-check.png`, used on 1 page)

```
Generate from scratch: Two hands parting the fur on the neck of a calm medium-sized dog to check for ticks, on a sunny patio. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 22. Treat neighbouring flats together (`neighbour-flats.png`, used on 1 page)

```
Generate from scratch: A modern apartment building corridor with two neighbouring front doors open, a technician’s sprayer standing between them on the floor, clean light corridor. Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 23. Seal gaps around pipes under sinks (`sink-pipe-gap.png`, used on 1 page)

```
Generate from scratch: A gloved hand with a sealant gun closing the gap around a pipe where it goes into the wall under a kitchen sink, cabinet open. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

### 24. Check suitcases before the bedroom (`suitcase-check.png`, used on 1 page)

```
Generate from scratch: An open suitcase standing on the tiled floor of a villa entrance hall next to the front door, not in a bedroom, a gloved hand shining a small torch along the zip and inner lining seams. Only the hands and forearms show (no face, no body). Realistic phone photo, natural daylight, true-to-life colours, slightly imperfect framing, no HDR, no cinematic look. Modern Dubai home. No text, no readable labels, no logos, no watermark. Landscape 3:2.
```

## Area pages and their 4 photos

| Area | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| dubai-marina | mattress-check | drain-cover | balcony-net | garbage-room |
| jvc | construction-next-door | irrigation-away | drain-cover | garbage-room |
| jlt | balcony-dusk | rubbish-chute | sealed-food | service-report |
| al-barsha | termite-inspection | irrigation-away | suitcase-check | door-sweep |
| arabian-ranches | door-sweep | irrigation-away | clear-rubble | solar-check |
| dubai-hills-estate | ant-bait | wipe-spills | plant-saucer | seal-cracks |
| al-barari | water-feature | trim-planting | rodent-bait | termite-inspection |
| mirdif | termite-inspection | drain-cover | seal-cracks | stock-off-floor |
| palm-jumeirah | mattress-check | irrigation-away | terrace-bins | balcony-net |
| discovery-gardens | door-sweep | drain-cover | move-in | garbage-room |
| business-bay | mattress-check | run-water | garbage-room | balcony-net |
| downtown-dubai | sofa-check | balcony-dusk | run-water | garbage-room |
| jumeirah | termite-inspection | irrigation-away | drain-cover | solar-check |
| dubai-silicon-oasis | drain-cover | rubbish-chute | move-in | irrigation-away |
| the-springs-meadows | plant-saucer | short-grass | door-sweep | snake-photo |
| jumeirah-park-islands | rodent-bait | door-sweep | water-feature | termite-inspection |
| damac-hills | door-sweep | clear-rubble | plant-saucer | warm-lights |
| motor-city-sports-city | dog-tick-check | seal-cracks | door-sweep | drain-cover |
| international-city | neighbour-flats | sofa-check | sealed-food | drain-cover |
| deira | sink-pipe-gap | drain-cover | stock-off-floor | service-report |
| dubai-south | move-in | run-water | door-sweep | clear-rubble |
| dubailand | door-sweep | clear-rubble | irrigation-away | snake-photo |
