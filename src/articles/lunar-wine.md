---
layout: article.njk
uuid: 6b300c5b-6aab-42dd-971f-2cde69ec99e0
aliases: ["lunar-wine"]
menu: wandering-chef-items
title: "Lunar Wine"
category: Equipment
foodLevel: "1+"
foodBrief: "Low-light vision and easier targeting of concealed creatures, then sleep."
date: 2026-12-06
summary: "A silvery wine, a processed brew in four tiers that gives low-light vision and eases targeting concealed creatures, then puts you to sleep."
---

<div class="stat-block" id="lunar-wine">
  <h4 class="stat-block-title">Lunar Wine <span class="stat-block-action">Item 1+</span></h4>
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
    <p>A pale, silvery wine pressed from grapes ripened under the moon, with alchemical silver dissolved in it. The dark turns clear and bright as you drink, and the sleep it holds back is waiting for you at the bottom of the glass.</p>
  </div>
  <p>For 1 hour, you have low-light vision, and the flat check to target a creature that's concealed from you is lower, according to the tier. When this ends, for 1 minute you must attempt a Fortitude save at the start of each of your turns, with the DC given by the tier. On a failure, you fall asleep: you're unconscious, and you stay asleep until the minute ends, unless you take damage or another creature spends an Interact action to shake you awake.</p>
  <p><strong>Keep Drinking</strong> If you drink Lunar Wine of the same tier again while the benefit lasts or while you're under its drawback, the drawback ends and the benefit starts over. When the new benefit ends, the drawback lasts 2 minutes after two drinks, or 3 minutes after three, and the DC is 2 higher after two drinks, or 4 higher after three.</p>

  <div class="stat-block-section"><span>Lesser</span><span>Item 1</span></div>
  <p><strong>Price</strong> 3 gp. The flat check is DC 4 instead of DC 5. The save is DC 15.</p>

  <div class="stat-block-section"><span>Moderate</span><span>Item 3</span></div>
  <p><strong>Price</strong> 12 gp. The flat check is DC 3 instead of DC 5. The save is DC 18.</p>

  <div class="stat-block-section"><span>Greater</span><span>Item 7</span></div>
  <p><strong>Price</strong> 70 gp. The flat check is DC 2 instead of DC 5. The save is DC 23.</p>

  <div class="stat-block-section"><span>Major</span><span>Item 15</span></div>
  <p><strong>Price</strong> 1,300 gp. There is no flat check at all for concealed creatures. The save is DC 34.</p>
</div>

<p>A <strong>brew</strong> is an alchemical drink with a strong benefit and a drawback. You gain both when you drink it, but the drawback is held off until the benefit ends. Drinking the same brew again renews the benefit and holds the drawback off once more, but makes it worse, to a maximum of three drinks.</p>

<p>A <strong>processed</strong> food takes too long to make with Quick Cooking's Create Food. Use its <a href="{{ 'quick-cooking' | articleUrl(collections.articles) | url }}">Create Processed Food</a> option, which takes 1 minute, or make it in advance. Quick Cooking limits effects to 10 minutes, so make these in advance to get the full hour.</p>
