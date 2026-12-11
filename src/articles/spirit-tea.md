---
layout: article.njk
uuid: 34b5c48c-f960-4f6f-8648-014d6f49ca88
aliases: ["spirit-tea"]
menu: wandering-chef-items
title: "Spirit Tea"
category: Equipment
foodLevel: "1+"
foodBrief: "Hides you for a moment, then deals spirit damage and weakens your saves."
date: 2026-12-06
summary: "A ghostly tea, a snack and brew in four tiers that makes you concealed, invisible and at last incorporeal for a moment, then costs you spirit damage and your saves."
---

<div class="stat-block" id="spirit-tea">
  <h4 class="stat-block-title">Spirit Tea <span class="stat-block-action">Item 1+</span></h4>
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
    <p>A faintly glowing tea of grave-moss and pale petals, steeped in water drawn at midnight. It leaves you thin and cold as a rumor, and takes something from you in return.</p>
  </div>
  <p>For 1 minute, you gain the benefit given by the tier. When this ends, for 10 minutes you take a -1 status penalty to all saving throws, and you take persistent spirit damage according to the tier.</p>
  <p><strong>Keep Drinking</strong> If you drink Spirit Tea again while the benefit lasts or while you're under its drawback, the persistent damage stops, the penalty ends, and the benefit starts over for another minute. When the new benefit ends, the penalty is -2 and the persistent damage is doubled after two drinks, or the penalty is -3 and the damage is tripled after three, to a maximum of three drinks.</p>

  <div class="stat-block-section"><span>Lesser</span><span>Item 1</span></div>
  <p><strong>Price</strong> 3 gp. You're concealed from all creatures. Persistent spirit damage 1d4 after one drink, 2d4 after two, or 3d4 after three.</p>

  <div class="stat-block-section"><span>Moderate</span><span>Item 3</span></div>
  <p><strong>Price</strong> 12 gp. You're invisible, but using a hostile action ends the effect. Persistent spirit damage 1d6 after one drink, 2d6 after two, or 3d6 after three.</p>

  <div class="stat-block-section"><span>Greater</span><span>Item 7</span></div>
  <p><strong>Price</strong> 70 gp. You're invisible, and using a hostile action doesn't end it. Persistent spirit damage 2d6 after one drink, 4d6 after two, or 6d6 after three.</p>

  <div class="stat-block-section"><span>Major</span><span>Item 15</span></div>
  <p><strong>Price</strong> 1,300 gp. You're invisible, and using a hostile action doesn't end it. You're also incorporeal until the end of your next turn: you can move through solid objects, but you can't end your movement in one, and if you're inside a solid object when this ends, you're pushed to the nearest open space and take 1d6 force damage for every 5 feet you move. Persistent spirit damage 3d6 after one drink, 6d6 after two, or 9d6 after three.</p>
</div>

<p>A <strong>brew</strong> is an alchemical drink with a strong benefit and a drawback. You gain both when you drink it, but the drawback is held off until the benefit ends. Drinking the same brew again renews the benefit and holds the drawback off once more, but makes it worse, to a maximum of three drinks.</p>

<p>A <strong>snack</strong> is a small alchemical food that's eaten quickly. <a href="{{ 'quick-cooking' | articleUrl(collections.articles) | url }}">Quick Cooking</a> can create only snacks, and Spirit Tea is one.</p>
