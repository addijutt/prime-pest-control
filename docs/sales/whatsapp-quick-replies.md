# WhatsApp quick replies

Ready messages for WhatsApp Business. Save each one once, then type the shortcut (for example `/roach`)
in any chat and the full message appears. Change [Name], [area] and [time] before you send.

Prices and warranties here are the same as the website (`src/config/prices.ts`). If a price changes
on the website, change it here too.

## How to set it up (one time, about 30 minutes)

1. WhatsApp Business → **Settings → Business tools → Quick replies → +**
2. **Message**: paste the text. **Shortcut**: the word after `/` (for example `roach`).
3. Do the same for every message below.

Also in **Business tools**:
- **Greeting message**: ON, "Send to everyone", text = `/hi` below.
- **Labels**: make these 5: `New lead`, `Price sent`, `Booked`, `Job done`, `Review asked`.
  Put a label on every chat, so you can see who to follow up.

## Golden rules

- **Reply in 5 minutes.** A fast simple reply wins more jobs than a slow perfect one.
- **Always end with a question** ("Which area?", "Which time suits you?"). Then the customer replies.
- **Never type a price from memory.** Use the price messages below.
- Messages from the website end with **"Ref: XXXXXX"**. When that customer books, find the Ref in the
  Leads sheet and fill in Booked? / Job value / Booked on.

---

## 1. Start of the chat

**/hi** (also the Greeting message)
```
Hi, thank you for contacting Prime Pest Control 👋
Which pest is the problem, and which area are you in?
```

**/details**
```
Thank you. To give you the exact price, please tell me:
1. Which area?
2. Apartment or villa?
3. How many bedrooms?
A photo of the problem also helps a lot 📸
```

**/photo**
```
Can you send a photo or short video of what you see? Then I can tell you exactly what it is and the best treatment.
```

**/missed** (send right after a missed call)
```
Hi, this is Prime Pest Control. Sorry we missed your call. How can we help you? Please tell me the pest and your area, and I will send you the price right away.
```

**/arabic** (when a customer writes in Arabic)
```
أهلاً وسهلاً، شكراً لتواصلك مع Prime Pest Control 🌿
Can we continue in English? Please tell me the pest and your area.
```

**/sorry** (if you replied late)
```
Sorry for the late reply, and thank you for waiting. 
```

---

## 2. Prices

All prices start from the amount shown. Bigger homes cost more, so always ask the size.

**/general**
```
*General pest control* (cockroaches, ants, spiders and other crawling insects)
🏢 Apartment: from AED 199 (studio / 1-bedroom)
🏡 Villa: from AED 449 (inside + garden)
✅ 90-day warranty. If the pests come back, we treat again for free.
Which area, and how many bedrooms?
```

**/roach**
```
*Cockroach treatment*
🏢 Apartment: from AED 179 (studio / 1-bedroom)
🏡 Villa: from AED 399 (inside, drains and garden)
Gel bait + spray in the kitchen, bathrooms and drains, with a follow-up visit after 2 to 3 weeks if needed.
✅ 90-day warranty. If they come back, we treat again for free.
Which area, and how many bedrooms?
```

**/bedbug**
```
*Bed bug treatment*
🏢 Apartment: from AED 349 (studio / 1-bedroom)
🏡 Villa: from AED 1,199 (up to 3 bedrooms)
2 visits, 10 to 14 days apart. The second visit kills the young bugs that hatch from eggs, so it is very important.
✅ 90-day warranty. If they come back, we treat again for free.
Which area, and how many bedrooms?
```

**/ant**
```
*Ant treatment*
🏢 Apartment: from AED 179
🏡 Villa: from AED 349
1 visit, with a follow-up if needed.
✅ 90-day warranty. If they come back, we treat again for free.
Which area, and how many bedrooms?
```

**/rat**
```
*Rat and mouse control*
🏢 Apartment: from AED 299
🏡 Villa: from AED 449
Baits and traps placed safely, plus a follow-up visit. We also show you where they get in, so you can close the gaps.
✅ 90-day warranty. If they come back, we treat again for free.
Which area, and is it an apartment or villa?
```

**/termite**
```
*Termite control*
🔍 Inspection: AED 250 for a villa or townhouse, with written findings. If you book the treatment, we deduct the AED 250 from the price.
🏡 Treatment: from AED 1,500 (villa, 3 to 4 bedrooms)
✅ 90-day warranty.
Can you send a photo of the damage or the mud tubes?
```

**/pigeon**
```
*Pigeon control*
From AED 349 per balcony, ledge or area: cleaning + deterrents.
🕸️ Bird netting: from AED 8 per sq ft, installed (strong UV-resistant net)
📍 Bird spikes: from AED 50 per metre, installed
✅ Long-term guarantee on the installation: free repair, and a free visit if birds get back in.
Can you send a photo of the balcony or area?
```

**/net**
```
*Bird netting*
From AED 8 per sq ft, installed. Strong UV-resistant net, and we keep the balcony view clear.
We come to measure for free first, then you get the exact price.
✅ Long-term guarantee: free repair, and a free visit if birds get back in.
Please send a photo of the balcony and your area.
```

**/mosquito**
```
*Mosquito treatment*
From AED 299 for a villa garden, 1 visit. Monthly plans are available for the summer.
We treat the places where they breed (water, plants, drains) and where they rest.
Which area?
```

**/wasp**
```
*Wasp or hornet nest removal*
From AED 249 per nest, 1 visit.
✅ 90-day warranty.
Please do not try to remove it yourself. Can you send a photo of the nest and tell me your area?
```

**/scorpion**
```
*Scorpion and camel spider treatment*
🦂 Scorpions: from AED 299 (villa perimeter)
🕷️ Camel spiders: from AED 249 (villa)
We treat around the house and garden and show you where they get in.
Which area?
```

**/movein**
```
*Move-in / move-out treatment* (empty home, before you move in)
🏢 Apartment: from AED 249 (studio / 1-bedroom)
🏡 Villa: from AED 549
✅ 90-day warranty.
Which area, how many bedrooms, and when do you move in?
```

**/annual**
```
*Annual pest control contract*
🏢 Apartment: from AED 599 per year (3 to 4 visits)
🏡 Villa: from AED 1,199 per year (4 visits)
Free extra visits within 48 hours if cockroaches, ants, spiders or other crawling insects come back.
(Bed bugs, termites, rats, birds and wasp nests are treated separately.)
Which area, and how many bedrooms?
```

**/business**
```
*Pest control for businesses* (restaurants, cafes, offices, buildings, warehouses)
We come for a free survey first, then send you a written quote. Contracts are monthly or quarterly, with a report after every visit.
What type of business is it, and which area?
```

---

## 3. Booking

**/time**
```
Great 👍 Which day and time suits you? We are open 24/7, and same-day visits are often possible.
```

**/booked**
```
✅ *Booking confirmed*
📅 [day], [time]
📍 [area]
🪲 [service]
💰 AED [price]
Our technician will message you before coming. Thank you for choosing Prime Pest Control!
```

**/prepare**
```
*Before the visit, please:*
• Empty the kitchen cabinets under the sink, or move food into closed boxes
• Cover or put away open food, dishes and pet bowls
• Cover fish tanks and switch off the pump
• Keep kids and pets in another room during the treatment
Thank you, this helps the treatment work better.
```

**/prepbedbug**
```
*Before the bed bug treatment, please:*
• Wash bed sheets and clothes from the bedroom on hot (60°C) and dry them on hot
• Put clean clothes in sealed bags
• Move the bed a little away from the wall
• Do not move furniture or mattresses to other rooms (the bugs travel with them)
• Keep kids and pets out of the bedroom during the treatment
```

**/onway**
```
Hi [Name], our technician is on the way and will arrive in about [minutes] minutes 🚐
```

**/done**
```
Thank you [Name], the treatment is done ✅
Please stay out of the treated rooms for about 4 hours, and keep kids and pets out until surfaces are dry. Then open the windows for some fresh air.
Remember you have a 90-day warranty. If the pests come back, just message us here.
```

---

## 4. Customer questions

**/safe**
```
Yes, it is safe for kids and pets 👍 We use products approved by Dubai Municipality. Kids and pets just stay out of the treated area until it is dry, usually 2 to 4 hours. We tell you exactly how long.
```

**/warranty**
```
Our treatments have a 90-day (3-month) warranty. If the same pest comes back in that time, we come back and treat again for free.
Bird netting and spikes have a long-term guarantee: free repair, and a free visit if birds get back in.
And every job has our 100% satisfaction guarantee. If you are not happy, tell us and we put it right.
```

**/callout**
```
The visit fee is AED 50. If you book the treatment, we deduct the AED 50 from the price, so the visit is free.
For villas, businesses, bird netting and solar panels, the survey visit is free.
```

**/licensed**
```
Yes, we are approved by Dubai Municipality, and our technicians are trained and use approved products only.
```

**/fumigation**
```
We do not do fumigation in homes, because it is not safe or allowed for homes in Dubai. For homes we use safe gel, bait and spray treatments that work very well. Fumigation is only for warehouses, containers and goods.
```

**/price-high** (when the customer says it is expensive)
```
I understand. Our price includes the warranty: if the pests come back in 90 days, the next visit is free. Many cheaper offers do not include that, and then you pay twice.
Would you like me to book a time for you?
```

**/pay** (edit the payment methods to what you accept before saving)
```
You can pay after the treatment by [cash / card / bank transfer]. 
```

**/no-service**
```
Sorry, we do not offer this service. If you have any other pest problem, we are happy to help.
```

---

## 5. Follow-up

**/follow** (1 day after sending a price, if no reply)
```
Hi [Name], just checking if you still need help with the [pest]. We have a slot available [today / tomorrow]. Shall I book it for you?
```

**/check** (3 to 5 days after the job)
```
Hi [Name], how is everything after the treatment? Any pests seen since then? 
```

**/review**: use the messages in `docs/review-messages.md` (send on the day of the job).

---

## 6. Videos of our work (real jobs)

Real job videos build trust faster than any message. Send the right one when a customer asks
"how do you do it?" or is not sure yet. WhatsApp Business lets you **attach a video to a quick reply**
(Quick replies → + → tap the paperclip / media icon), so save each message below with its video.
Use the `reel_voice.mp4` file from `Desktop/Prime-Job-Reels/<folder>`.

**/video** (any pest, attach `01-How-we-work`)
```
Here is a short video from our real jobs in Dubai, so you can see how we work 👇
Which pest is the problem at your place?
```

**/roachvideo** (cockroaches, attach `02-Cockroach-drains`)
```
This is from one of our jobs in a Dubai villa: cockroaches living in the drain chamber, and how we treat them at the source 👇
Do you see them more in the kitchen or the bathroom?
```

**/birdvideo** (pigeons, roofs, balconies, attach `03-Roof-bird-netting`)
```
Here is a villa roof we netted in Dubai, before and after 👇
Is the problem on your balcony or your roof? A photo helps me give you the exact price.
```

**/villavideo** (villas, gardens, ants, scorpions, general pest control, attach `04-Villa-outdoor`)
```
This is how we treat the outside of a villa in Dubai: walls and doors, garden beds, the green wall, furniture and every drain 👇
Is your villa in [area]? Tell me the size (bedrooms) and I will send you the price.
```

Rule: only send videos of **real** jobs as "our job". The pigeon balcony Reel made with AI pictures is for Instagram only, never "our job".
