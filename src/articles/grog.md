---
layout: article.njk
uuid: 1cb8d8a3-9f2e-4a92-b215-6e0c4504510e
aliases: ["grog"]
menu: wandering-chef-items
title: "Grog"
category: Equipment
foodLevel: "1+"
foodBrief: "Temporary Hit Points for a minute, then persistent poison."
date: 2026-12-05
summary: "A hard-hitting brew in four tiers: plenty of temporary Hit Points for a minute, then persistent poison."
---

<div class="stat-block" id="grog">
  <h4 class="stat-block-title">Grog <span class="stat-block-action">Item 1+</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Alchemical</span>
    <span class="trait">Brew</span>
    <span class="trait">Consumable</span>
    <span class="trait">Snack</span>
  </div>
  <p><strong>Usage</strong> held in 1 hand; <strong>Bulk</strong> L<br>
  <strong>Activate</strong> {% actionIcon "one" %} (manipulate)</p>
  <div class="stat-block appearance-block">
    <p class="appearance-label">Appearance</p>
    <p>A battered flask of whatever liquor was to hand, tossed hastily together with alchemical salts and other bits. It hits like a fist, and keeps hitting after you stop feeling it.</p>
  </div>
  <p>For 1 minute, you have temporary Hit Points according to the tier. When this ends, you take persistent poison damage according to the tier, which your resistances and immunities don't reduce.</p>
  <p><strong>Keep Drinking</strong> If you drink Grog of the same tier again while the benefit lasts or while you're taking its persistent damage, that damage stops, and you regain the temporary Hit Points for another minute. When the new benefit ends, the persistent damage is greater, according to how many you've drunk, to a maximum of three.</p>

  <div class="stat-block-section"><span>Lesser</span><span>Item 1</span></div>
  <p><strong>Price</strong> 3 gp. 8 temporary Hit Points. Persistent poison 1d4 after one drink, 2d4 after two, or 3d4 after three.</p>

  <div class="stat-block-section"><span>Moderate</span><span>Item 3</span></div>
  <p><strong>Price</strong> 12 gp. 15 temporary Hit Points. Persistent poison 1d6 after one drink, 2d6 after two, or 3d6 after three.</p>

  <div class="stat-block-section"><span>Greater</span><span>Item 7</span></div>
  <p><strong>Price</strong> 70 gp. 30 temporary Hit Points. Persistent poison 2d6 after one drink, 4d6 after two, or 6d6 after three.</p>

  <div class="stat-block-section"><span>Major</span><span>Item 15</span></div>
  <p><strong>Price</strong> 1,300 gp. 55 temporary Hit Points. Persistent poison 4d6 after one drink, 8d6 after two, or 12d6 after three.</p>
</div>

<p>A <strong>brew</strong> is an alchemical drink with a strong benefit and a drawback. You gain both when you drink it, but the drawback is held off until the benefit ends. Drinking the same brew again renews the benefit and holds the drawback off once more, but makes it worse, to a maximum of three drinks.</p>

<p>A <strong>snack</strong> is a small alchemical food that's eaten quickly. <a href="{{ 'quick-cooking' | articleUrl(collections.articles) | url }}">Quick Cooking</a> can create only snacks, and Grog is one.</p>
