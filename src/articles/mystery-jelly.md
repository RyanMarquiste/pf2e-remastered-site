---
layout: article.njk
uuid: 746b5f11-19e6-4024-98fe-761982713847
aliases: ["mystery-jelly"]
menu: wandering-chef-items
title: "Mystery Jelly"
category: Equipment
date: 2026-12-06
summary: "A wobbling jelly, a snack in four tiers that gives one of six benefits, chosen at random."
---

<div class="stat-block" id="mystery-jelly">
  <h4 class="stat-block-title">Mystery Jelly <span class="stat-block-action">Item 1+</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Alchemical</span>
    <span class="trait">Consumable</span>
    <span class="trait">Snack</span>
  </div>
  <p><strong>Usage</strong> held in 1 hand; <strong>Bulk</strong> L<br>
  <strong>Activate</strong> {% actionIcon "one" %} (manipulate)</p>
  <div class="stat-block appearance-block">
    <p class="appearance-label">Appearance</p>
    <p>A wobbling cube of jelly in a color that won't hold still, set with alchemical gelatin. You can never tell what flavor it will be until you bite in, and every one of them does you some good.</p>
  </div>
  <p>When you eat it, its flavor is random: roll a d6 to see which. For 10 minutes, you gain that flavor's benefit, with the amount given by the tier.</p>
  <ol>
    <li><strong>Cherry.</strong> Temporary Hit Points.</li>
    <li><strong>Orange.</strong> A status bonus to your Speed.</li>
    <li><strong>Lemon.</strong> An item bonus to Perception checks.</li>
    <li><strong>Lime.</strong> An item bonus to Fortitude saves.</li>
    <li><strong>Blueberry.</strong> An item bonus to Reflex saves.</li>
    <li><strong>Grape.</strong> An item bonus to Will saves.</li>
  </ol>

  <div class="stat-block-section"><span>Lesser</span><span>Item 1</span></div>
  <p><strong>Price</strong> 3 gp. 5 temporary Hit Points, a +5-foot status bonus to Speed, or a +1 item bonus.</p>

  <div class="stat-block-section"><span>Moderate</span><span>Item 3</span></div>
  <p><strong>Price</strong> 12 gp. 10 temporary Hit Points, a +5-foot status bonus to Speed, or a +1 item bonus.</p>

  <div class="stat-block-section"><span>Greater</span><span>Item 7</span></div>
  <p><strong>Price</strong> 70 gp. 18 temporary Hit Points, a +10-foot status bonus to Speed, or a +2 item bonus.</p>

  <div class="stat-block-section"><span>Major</span><span>Item 15</span></div>
  <p><strong>Price</strong> 1,300 gp. 30 temporary Hit Points, a +15-foot status bonus to Speed, or a +3 item bonus.</p>
</div>

<p>A <strong>snack</strong> is a small alchemical food that's eaten quickly. <a href="{{ 'quick-cooking' | articleUrl(collections.articles) | url }}">Quick Cooking</a> can create only snacks.</p>
