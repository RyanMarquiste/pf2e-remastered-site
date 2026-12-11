---
layout: article.njk
uuid: e83df29a-0d24-41ad-a83d-8256e67bbb90
aliases: ["blood-sausage"]
menu: wandering-chef-items
title: "Blood Sausage"
category: Equipment
foodLevel: "1+"
foodBrief: "Guards against bleeding and being drained for 24 hours."
date: 2026-12-03
summary: "A hearty processed sausage in four tiers that guards against bleeding and being drained for 24 hours."
---

<div class="stat-block" id="blood-sausage">
  <h4 class="stat-block-title">Blood Sausage <span class="stat-block-action">Item 1+</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Alchemical</span>
    <span class="trait">Consumable</span>
    <span class="trait">Hearty</span>
    <span class="trait">Processed</span>
    <span class="trait">Savory</span>
  </div>
  <p><strong>Usage</strong> held in 1 hand; <strong>Bulk</strong> L<br>
  <strong>Activate</strong> 10 minutes (manipulate)</p>
  <div class="stat-block appearance-block">
    <p class="appearance-label">Appearance</p>
    <p>A thick, dark sausage, fried until the skin splits and served hot with onions. It's heavy food that keeps the blood where it belongs.</p>
  </div>
  <p>For 24 hours, you gain an item bonus to saving throws against bleed and drained effects, and the DC of your flat checks to end persistent bleed damage is lower, according to the tier.</p>

  <div class="stat-block-section"><span>Lesser</span><span>Item 1</span></div>
  <p><strong>Price</strong> 3 gp. +1 item bonus to saves, and the flat check DC is 10 instead of 15.</p>

  <div class="stat-block-section"><span>Moderate</span><span>Item 3</span></div>
  <p><strong>Price</strong> 12 gp. +2 item bonus to saves, and the flat check DC is 10 instead of 15.</p>

  <div class="stat-block-section"><span>Greater</span><span>Item 7</span></div>
  <p><strong>Price</strong> 70 gp. +2 item bonus to saves, and the flat check DC is 5 instead of 15.</p>

  <div class="stat-block-section"><span>Major</span><span>Item 15</span></div>
  <p><strong>Price</strong> 1,300 gp. +3 item bonus to saves, and the flat check DC is 5 instead of 15.</p>
</div>

<p>A <strong>processed</strong> food takes too long to make with Quick Cooking's Create Food. Use its <a href="{{ 'quick-cooking' | articleUrl(collections.articles) | url }}">Create Processed Food</a> option, which takes 1 minute, or make it in advance. Quick Cooking limits effects to 10 minutes, so make this in advance to get the full 24 hours.</p>
