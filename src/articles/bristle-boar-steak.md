---
layout: article.njk
uuid: e72fb181-2b60-4995-856f-f98227c40793
aliases: ["bristle-boar-steak"]
menu: wandering-chef-items
title: "Bristle Boar Steak"
category: Equipment
foodLevel: "1+"
foodBrief: "Melee damage bonus, but no concentrate actions."
date: 2026-12-06
summary: "A charred steak, a processed food in four tiers that boosts melee damage but stops you using concentrate actions."
---

<div class="stat-block" id="bristle-boar-steak">
  <h4 class="stat-block-title">Bristle Boar Steak <span class="stat-block-action">Item 1+</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Alchemical</span>
    <span class="trait">Consumable</span>
    <span class="trait">Hearty</span>
    <span class="trait">Processed</span>
    <span class="trait">Savory</span>
  </div>
  <p><strong>Usage</strong> held in 1 hand; <strong>Bulk</strong> L<br>
  <strong>Activate</strong> {% actionIcon "one" %} (manipulate)</p>
  <div class="stat-block appearance-block">
    <p class="appearance-label">Appearance</p>
    <p>A thick steak from a boar with a spiked, bristling hide, charred hard and eaten with a hunter's appetite. It sets the blood roaring, and leaves no room in your head for anything but the fight.</p>
  </div>
  <p>For 10 minutes, you gain a status bonus to damage rolls with melee Strikes, according to the tier. While it lasts, you can't use actions that have the concentrate trait.</p>

  <div class="stat-block-section"><span>Lesser</span><span>Item 1</span></div>
  <p><strong>Price</strong> 3 gp. +1 status bonus to melee damage.</p>

  <div class="stat-block-section"><span>Moderate</span><span>Item 3</span></div>
  <p><strong>Price</strong> 12 gp. +2 status bonus to melee damage.</p>

  <div class="stat-block-section"><span>Greater</span><span>Item 7</span></div>
  <p><strong>Price</strong> 70 gp. +3 status bonus to melee damage.</p>

  <div class="stat-block-section"><span>Major</span><span>Item 15</span></div>
  <p><strong>Price</strong> 1,300 gp. +4 status bonus to melee damage.</p>
</div>

<p>A <strong>processed</strong> food takes too long to make with Quick Cooking's Create Food. Use its <a href="{{ 'quick-cooking' | articleUrl(collections.articles) | url }}">Create Processed Food</a> option, which takes 1 minute, or make it in advance. Quick Cooking limits effects to 10 minutes, which is the full length of this steak's effect.</p>
