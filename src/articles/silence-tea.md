---
layout: article.njk
uuid: 7a121800-5a02-471d-9a6a-d0cacab30cbd
aliases: ["silence-tea"]
menu: wandering-chef-items
title: "Silence Tea"
category: Equipment
foodLevel: "1+"
foodBrief: "Sonic resistance and a bonus against auditory effects, then silence."
date: 2026-12-06
summary: "A processed brew in four tiers: sonic resistance and a bonus against auditory and linguistic effects, then a spell of silence."
---

<div class="stat-block" id="silence-tea">
  <h4 class="stat-block-title">Silence Tea <span class="stat-block-action">Item 1+</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Alchemical</span>
    <span class="trait">Brew</span>
    <span class="trait">Consumable</span>
    <span class="trait">Processed</span>
  </div>
  <p><strong>Usage</strong> held in 1 hand; <strong>Bulk</strong> L<br>
  <strong>Activate</strong> {% actionIcon "one" %} (manipulate)</p>
  <div class="stat-block appearance-block">
    <p class="appearance-label">Appearance</p>
    <p>A pale, bitter tea of numbing herbs and alchemical clay, brewed until the steam itself stops hissing. The first sip hushes the world, and the last takes your voice along with it.</p>
  </div>
  <p>For 10 minutes, you have resistance to sonic damage and an item bonus to saving throws against auditory and linguistic effects, according to the tier. When this ends, you are silenced for 10 minutes: you can't use language to communicate, and you can't use abilities or effects with the linguistic trait.</p>
  <p><strong>Keep Drinking</strong> If you drink Silence Tea of the same tier again while the benefit lasts or while you're silenced by it, the silence ends and the benefit starts over. When the new benefit ends, the silence lasts 20 minutes after two drinks, or 30 minutes after three or more.</p>

  <div class="stat-block-section"><span>Lesser</span><span>Item 1</span></div>
  <p><strong>Price</strong> 3 gp. Resistance 3 to sonic damage and a +1 item bonus to saves.</p>

  <div class="stat-block-section"><span>Moderate</span><span>Item 3</span></div>
  <p><strong>Price</strong> 12 gp. Resistance 5 to sonic damage and a +1 item bonus to saves.</p>

  <div class="stat-block-section"><span>Greater</span><span>Item 7</span></div>
  <p><strong>Price</strong> 70 gp. Resistance 8 to sonic damage and a +2 item bonus to saves.</p>

  <div class="stat-block-section"><span>Major</span><span>Item 15</span></div>
  <p><strong>Price</strong> 1,300 gp. Resistance 15 to sonic damage and a +3 item bonus to saves.</p>
</div>

<p>A <strong>brew</strong> is an alchemical drink with a strong benefit and a drawback. You gain both when you drink it, but the drawback is held off until the benefit ends. Drinking the same brew again renews the benefit and holds the drawback off once more, but makes it worse, to a maximum of three drinks.</p>

<p>A <strong>processed</strong> food takes too long to make with Quick Cooking's Create Food. Use its <a href="{{ 'quick-cooking' | articleUrl(collections.articles) | url }}">Create Processed Food</a> option, which takes 1 minute, or make it in advance. Quick Cooking limits effects to 10 minutes, which is the full length of this tea.</p>
