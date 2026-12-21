---
title: After-State Devlog
date: 2026-12-16
game: after-state
type: devlog
summary: New zones and quests, play with friends, Collect / Fuse / Claim All, gear stats that finally count, an Arena retune and a long list of fixes.
cover: /assets/img/afterstate-hero.webp
---

Season 1 has been live for a little over a week, and you've sent me a ton of feedback. Bug reports, balance notes, "this feels weird" messages, all of it. Thank you. Because of that, I'm opening some content early that was planned for next season, and fixing everything you reported so far.

## New content (opened early)

**4 new expedition zones** for higher levels, with bigger rewards and better loot the deeper you go:

- **Sunken Metro Station**, level 13 (1 hour)
- **Overgrown Greenhouse**, level 16 (3 hours)
- **Desecrated Cathedral**, level 20 (6 hours)
- **The Secret Safe**, level 25 (10 hours, the best odds for Epic and Legendary gear)

**6 new weekly quests** for levels 15, 18 and 20, including the elite **Arena Champion** (50 wins).

**Level milestone avatars.** Reach levels 15, 20, 25, 30 and 35 to unlock Engineer, Rogue, Medic, Alchemist and Death Dealer. New players now start with 3 avatars and earn the rest by playing. If you're already using one of these, you keep it.

## Play with friends

After-State is better with your crew. Grab your personal invite link in **Settings > Referral Program**. Every friend who joins with it earns you loot crates as they level up: a Scrap Crate when they sign up, then bigger crates at levels 5, 10 and 20, plus a Forbidden Stash for every 5 friends who reach level 5. The invite link also works if your friend opens the home page first and signs in from there, which it didn't before.

Once they're in: add them as friends, duel them, trade gear and credits, join the same Order, and hit the weekly World Boss together.

## Less clicking

- **Collect All** in the Shelter. One button on the Harvest card collects every station, and the station icons now update right away (before, you had to refresh the page).
- **Fuse All.** AUTO in Fusion now lists every set of 3 identical items, one per row. Remove the ones you want to keep and fuse the rest in one click. Items you can fuse are shown first.
- **Claim All** in the Season Pass, and the track scrolls straight to your next reward.
- **Mining reports show what you found**: the actual items with their art and rarity, not just "1x Rare". Everything a shift finds is already in your bag, and the report now says so.
- **Mines give all three resources.** Every mine now pays Scrap Metal, Toxic Chemicals and Mutagens, and reports name them in full.
- **Bag full in the Arena?** A banner now tells you how many drops went to your Mailbox, with a button to go claim them.
- **Replay a Tutorial** (Settings) lists the level tutorials one level at a time instead of one 20-step run.

## Balance changes

- **Gear stats now really count in combat.** Items store their stats in a way the combat code wasn't reading, so in fights your gear gave a rough "power by slot" instead of its real stats, and **boots gave nothing at all**. Now every stat on the item card counts, including the HP on helmets and body armor. Some items had no stats at all (mostly mining finds). They now have their proper stats, and new drops always will.
- **Arena retune.** Every fight used to run the full 20 rounds without a knockout, so a tiny edge decided it: "Equal" opponents were a free win, and "Hard" mostly came down to faction advantage. Fights now end in a knockout in about 14 rounds, "Equal" opponents are really your match, and "Hard" is hard. Your skills still give you an edge.
- **Dungeon AP.** Skills cost AP, but the meter refilled every turn, so it never moved. AP now only refills on turns you strike or use an item, so you choose when to spend it.
- **Leveling after level 15 is slower.** Up to 15 nothing changes. From 15 on, each level needs a bit more XP than before. Early levels stay fast; the late game now lasts longer, and the new zones and quests give you more to do there.
- **Solo Risky expeditions** now really halve your success chance, like they already did with slaves. Strong players were getting the 1.5x rewards with almost no risk.
- **Dungeon rework.** Enemies used to either tickle you (1 damage per hit) or flatten you a few floors later. Their damage now scales smoothly with your defense, and every floor is tuned so that a player at the floor's power finishes with about half their HP, a bit less the deeper you go. Every floor you already cleared stays clearable, and the floors that felt like a wall are now a climb.
- **Power Surge** (weekly) used to ask for 50 Power, which everyone already had, so it completed by itself. Now you need to gain Power this week: 10 times your level, up to 100. The quest shows how far you are.

## Bug fixes

### Gear and items

- Fused items, and some arena drops, were marked "Survivor only" and couldn't be equipped. They now work for every faction, including items you already had.
- The Fusion result screen now shows the item's art instead of an icon.
- Gear for another faction is no longer greyed out completely: you can see its rarity, and items marked for Scrap turn red.
- Acid Walker L and R had each other's pictures. Wanderer Talisman and Sworn Sigil had a white square behind them.

### Crafting

- Experiments with the exact right recipe could still fail. Some recipes used a different internal name for Scrap Metal, so they never matched. Fixed, and the player who hit it got their resources back.
- An experiment that didn't match any recipe showed a raw error. It now fails normally.
- The experiment hint could point at a recipe you weren't allowed to discover yet. It now only suggests recipes you can unlock.

### Shelter

- Newly built Harvest stations came with full storage, because the timer started when you first opened the Shelter. The clock now starts when you build.
- Unbuilt (level 0) stations were already producing. They now produce only once built.
- Clicking a building now shows its art as a large banner instead of a tiny thumbnail.

### Expeditions, Rest and the Arena

- You could start Resting while out on an expedition or working a mine. Not anymore, and the game tells you why.
- The status panel showed an expedition's internal ID ("drains") instead of its name.
- Arena wins sometimes failed after you claimed the weekly "10 wins in a day" quest. Fixed, and the energy is refunded if a fight ever fails to save.

### Dungeon

- A run that was still open (after a reload or lost connection) could lock you out for 2 hours. It now resumes.
- The Sweep button on cleared floors was faded and looked disabled. It now stands out and shows how much loot it gives.
- Enemies were tiny on desktop. They now fill the scene.
- You could start a raid while resting, mining or out on an expedition. Not anymore, same as the Arena.

### Everything else

- The avatar picker showed icons instead of the real portraits, and listed every avatar in the game. It now shows yours, plus the ones you can unlock by leveling.
- The name picker for new accounts never opened. It does now.
- Credits in the top bar didn't update after Harvest upgrades or collecting.
- The quest "Alloy Theft" said "in a single session". It counts everything you collect while the quest is active.
- Replaying the level-up tutorials showed the steps of all levels mixed together. They now play in order.
- Arena hits now shake the screen with a quick flash, stronger on crits.

## A cleaner interface

The game used a lot of emoji as icons (swords, lightning bolts, boxes, medals) next to real art on the same screen. They're gone: stats, resources, medals, Order sigils and buttons now use one consistent icon set, and any item without art gets a proper placeholder. Text got tidier too, with fewer dots and arrows between words.

## What's next

- **A new gear tier** for levels 25 to 30.
- **Energy potions** are next on the balance list: right now you can buy energy without limit and fight all day.

Keep the reports coming on [Discord](https://discord.gg/t7Qq792f7p). Every one of them made it into this update.
