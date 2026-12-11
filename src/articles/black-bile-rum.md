---
layout: article.njk
uuid: cf951890-d165-47fe-8734-a3f013737959
aliases: ["black-bile-rum"]
menu: wandering-chef-items
title: "Black Bile Rum"
category: Equipment
foodLevel: "1+"
foodBrief: "Void resistance and a bonus against death effects, then drained."
date: 2026-12-06
summary: "A processed brew in four tiers: void resistance and a bonus against death effects, then a drained condition nothing can remove."
---

<div class="stat-block" id="black-bile-rum">
  <h4 class="stat-block-title">Black Bile Rum <span class="stat-block-action">Item 1+</span></h4>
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
    <p>A heavy, oily rum the color of old ink, aged in sealed casks with alchemical reagents until it tastes of iron and ash. It deadens the terror of the grave, and takes a measure of your life in payment.</p>
  </div>
  <p>For 10 minutes, you have resistance to void damage and an item bonus to saving throws against death effects, according to the tier. When this ends, you become drained 1 for 1 hour. Nothing can reduce or remove this condition until the hour is over, including resting.</p>
  <p><strong>Keep Drinking</strong> If you drink Black Bile Rum of the same tier again while the benefit lasts or while you're drained by it, the condition ends and the benefit starts over. When the new benefit ends, you become drained 2 after two drinks, or drained 3 after three or more, for 1 hour.</p>

  <div class="stat-block-section"><span>Lesser</span><span>Item 1</span></div>
  <p><strong>Price</strong> 3 gp. Resistance 3 to void damage and a +1 item bonus to saves against death effects.</p>

  <div class="stat-block-section"><span>Moderate</span><span>Item 3</span></div>
  <p><strong>Price</strong> 12 gp. Resistance 5 to void damage and a +2 item bonus to saves against death effects.</p>

  <div class="stat-block-section"><span>Greater</span><span>Item 7</span></div>
  <p><strong>Price</strong> 70 gp. Resistance 8 to void damage and a +2 item bonus to saves against death effects.</p>

  <div class="stat-block-section"><span>Major</span><span>Item 15</span></div>
  <p><strong>Price</strong> 1,300 gp. Resistance 15 to void damage and a +3 item bonus to saves against death effects.</p>
</div>

<p>A <strong>brew</strong> is an alchemical drink with a strong benefit and a drawback. You gain both when you drink it, but the drawback is held off until the benefit ends. Drinking the same brew again renews the benefit and holds the drawback off once more, but makes it worse, to a maximum of three drinks.</p>

<p>A <strong>processed</strong> food takes too long to make with Quick Cooking's Create Food. Use its <a href="{{ 'quick-cooking' | articleUrl(collections.articles) | url }}">Create Processed Food</a> option, which takes 1 minute, or make it in advance. Quick Cooking limits effects to 10 minutes, which is the full length of this rum's benefit.</p>
