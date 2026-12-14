# Collectible cards v2: "A day at the Kafei kissaten"

Decided with the owner in a grill-me session on 2026-12-14. This replaces the art direction in collectible-cards.md. The game rules there are unchanged.

## Decisions
- Style: Japanese café illustration, soft watercolour with fine ink lines, cosy and calm, picture-book (Ghibli-like mood, original art).
- Layout: full-bleed art edge to edge, with a soft cream band (#F1E7D9) across the bottom ~22% left EMPTY for text.
- Front text (added afterwards by Claude in Kafei's fonts, not by the AI): bean name, 3 tasting notes, card number "03/07". Flavour bars and the recipe go on the back.
- Set theme: one day in a tiny Japanese coffee shop (kissaten), dawn to midnight; laid side by side the 7 cards tell the day.
- Star: Kafei's own café cat (no SIAS mascots, so no permission needed for the art): brown tabby barista, cream belly, small dark-brown apron with the Kafei cup logo, calm sleepy smile.
- Consistency: make a character sheet first, owner approves, then attach it to every card.
- Bean cue: tasting notes as props in the scene + a colour mood per card. No SIAS bag in the art.
- Gold No. 8: the whole kissaten at closing, the cat bowing at the door at night, all 7 flavour props on the shelves, warm gold light; gold foil frame added at print.
- Tool: nano-banana on Open Generative AI, run by kafei-content after the owner approves the cost (~$0.09 per image; 1 sheet + 8 cards ≈ $0.81 plus redos).

## Card order (the day)
| No. | Bean | Moment | Props (from tasting notes) | Colour mood |
|---|---|---|---|---|
| 01 | Kyoho Field | dawn, misty window | purple Kyoho grapes, small white flowers, a slice of lime | soft lilac and pale mint |
| 02 | Peachy Pop | bright morning | ripe peaches, peach blossoms, cherries, a citrus slice | peach pink and warm yellow |
| 03 | Bubble Gum | noon | glass candy jars, strawberries, raspberries, gummy sweets | bubblegum pink and cream |
| 04 | Toffee Cake | afternoon tea | a toffee layer cake with dripping caramel, vanilla pod, nuts | caramel and honey |
| 05 | Barry Boo | golden hour | bowls of mixed berries, plums, a grape bunch | berry red and dusky gold |
| 06 | Milky Cat | evening | a latte with latte art, a milk jug, chocolate and nuts | warm brown and lamp glow |
| 07 | Cattopia | starry midnight | blueberries, a slice of blueberry cheesecake, candies | deep blue and starlight |
| 08 | Gold collector card | closing time | all 7 props on the shelves | night blue and warm gold |

## Prompts (nano-banana; same prompts work in Gemini Nano Banana)

### Step 1: character sheet (no attachment)
```
Character reference sheet for an original mascot, soft Japanese watercolour with fine ink linework, picture-book style, plain warm-white paper background.
The character: "the Kafei café cat", a small brown tabby cat who works as a barista. Coffee-brown tabby stripes, cream belly, chest and paws, soft round face, calm half-closed sleepy eyes and a gentle closed-mouth smile. Wears a small dark-brown apron (#1D1209) with a simple cream cup-shaped logo on the chest, no words on it.
Show on one sheet, evenly spaced, same scale, same colours in every view: front view standing, side view, back view, and three head close-ups: content smile, sleepy yawn, surprised.
No text, no labels, no letters anywhere. Not 3D, not photorealistic, not anime-glossy.
```

### Step 2: each card (attach the approved character sheet)
```
Use the attached character sheet as the exact design of the cat: same face, stripes, colours and dark-brown apron with the cream cup logo. Do not change the character.

Create one illustration for a collectible card, vertical 3:4, full-bleed (art reaches every edge).
STYLE (identical for every card): soft Japanese watercolour with fine ink linework, cosy picture-book mood, gentle paper grain, warm natural light. Setting is always the same tiny Japanese coffee shop (kissaten): a wooden counter, a hand-drip pour-over station, shelves with cups, a window. Not 3D, not photorealistic.
COMPOSITION: the cat is the main subject in the upper and middle part of the image. Keep the bottom 22% of the image calm and nearly empty: let it fade into a soft cream wash (#F1E7D9) with no objects, so text can be placed there later. Keep the cat's head and the key props well inside the edges (the outer 5% will be trimmed).
ABSOLUTELY NO text, letters, numbers, signs, logos or labels anywhere in the image (the apron logo is a simple cup shape only).

THIS CARD:
Moment of the day: [MOMENT]
The cat is: [ACTION]
Props from the coffee's flavour: [PROPS]
Colour mood: [COLOUR MOOD]
```
Fill for each card (ACTION suggestions):
- 01 Kyoho Field | dawn, misty window, first light | opening the shutters, sleepy, a bunch of grapes on the counter | purple Kyoho grapes, small white flowers, a slice of lime | soft lilac and pale mint
- 02 Peachy Pop | bright morning sun | arranging peach blossoms in a vase while the pour-over drips | ripe peaches, peach blossoms, cherries, a citrus slice | peach pink and warm yellow
- 03 Bubble Gum | noon, busy and cheerful | reaching up to a shelf of glass candy jars, tail curled happily | candy jars, strawberries, raspberries, gummy sweets | bubblegum pink and cream
- 04 Toffee Cake | afternoon tea | carefully slicing a toffee layer cake at the counter | toffee cake with dripping caramel, a vanilla pod, nuts | caramel and honey
- 05 Barry Boo | golden hour, long sunbeams | sitting by the window with a bowl of berries, watching the sunset | mixed berries, plums, a grape bunch | berry red and dusky gold
- 06 Milky Cat | evening, lamps on | pouring latte art into a cup, steam rising | a latte, a small milk jug, chocolate pieces, nuts | warm brown and lamp glow
- 07 Cattopia | starry midnight | dozing on the counter under the window full of stars, one paw on a cup | blueberries, a slice of blueberry cheesecake, wrapped candies | deep blue and starlight

### Step 3: gold No. 8 (attach the character sheet and cards 01–07)
```
Use the attached character sheet for the exact cat, and the attached seven cards for the shop, style and props.
Create the special final collector card illustration, vertical 3:4, full-bleed, same watercolour style.
Scene: the same kissaten at closing time, night outside. The café cat stands at the open door and bows politely to the viewer, a lantern glowing. Behind it, on the shelves and counter, all seven flavour props from the other cards are displayed together: grapes, peaches, candy jars, toffee cake, berries, a latte, blueberries. Warm gold lamp light against deep night blue; a little golden dust in the air.
Keep the bottom 22% a soft cream-to-gold wash with no objects, for text later. Keep key details inside the outer 5%.
ABSOLUTELY NO text, letters, numbers, signs or labels anywhere.
```
