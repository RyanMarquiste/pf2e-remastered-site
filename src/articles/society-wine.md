---
layout: article.njk
uuid: d298cb15-2a91-42fb-a0dd-558fd8230125
aliases: ["society-wine"]
menu: wandering-chef-items
title: "Society Wine"
category: Equipment
foodLevel: "1+"
foodBrief: "Diplomacy and Deception bonus, then stupefied."
date: 2026-12-05
summary: "A processed brew in four tiers: a bonus to Diplomacy and Deception, then a stupefied hangover."
---

<div class="stat-block" id="society-wine">
  <h4 class="stat-block-title">Society Wine <span class="stat-block-action">Item 1+</span></h4>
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
    <p>A slender bottle of deep red wine, steeped with alchemical spices. A glass of it makes every word come out just so, until the room starts to swim.</p>
  </div>
  <p>You gain an item bonus to Diplomacy and Deception checks, with the size and duration given by the tier. When this ends, you become stupefied 1. Nothing else reduces this condition, but its value drops by 1 every 10 minutes.</p>
  <p><strong>Keep Drinking</strong> If you drink Society Wine of the same tier again while the benefit lasts or while you're stupefied by it, the condition ends and the benefit starts over. When the new benefit ends, you become stupefied 2 after two drinks, or stupefied 3 after three or more.</p>

  <div class="stat-block-section"><span>Lesser</span><span>Item 1</span></div>
  <p><strong>Price</strong> 3 gp. +1 item bonus for 10 minutes.</p>

  <div class="stat-block-section"><span>Moderate</span><span>Item 3</span></div>
  <p><strong>Price</strong> 12 gp. +2 item bonus for 10 minutes.</p>

  <div class="stat-block-section"><span>Greater</span><span>Item 7</span></div>
  <p><strong>Price</strong> 70 gp. +2 item bonus for 1 hour.</p>

  <div class="stat-block-section"><span>Major</span><span>Item 15</span></div>
  <p><strong>Price</strong> 1,300 gp. +3 item bonus for 1 hour.</p>
</div>

<p>A <strong>brew</strong> is an alchemical drink with a strong benefit and a drawback. You gain both when you drink it, but the drawback is held off until the benefit ends. Drinking the same brew again renews the benefit and holds the drawback off once more, but makes it worse, to a maximum of three drinks.</p>

<p>A <strong>processed</strong> food takes too long to make with Quick Cooking's Create Food. Use its <a href="{{ 'quick-cooking' | articleUrl(collections.articles) | url }}">Create Processed Food</a> option, which takes 1 minute, or make it in advance. Quick Cooking limits effects to 10 minutes.</p>
