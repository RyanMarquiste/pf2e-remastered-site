---
layout: article.njk
uuid: 13fb2c49-ce77-433e-96be-19ab6ee75e74
aliases: ["bog-beans"]
menu: wandering-chef-items
title: "Bog Beans"
category: Equipment
foodLevel: "1+"
foodBrief: "A stench that sickens the creatures next to you."
date: 2026-12-06
summary: "Rotten marsh beans, a snack in four tiers that surrounds you with a stench that sickens the creatures next to you."
---

<div class="stat-block" id="bog-beans">
  <h4 class="stat-block-title">Bog Beans <span class="stat-block-action">Item 1+</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Alchemical</span>
    <span class="trait">Consumable</span>
    <span class="trait">Snack</span>
  </div>
  <p><strong>Usage</strong> held in 1 hand; <strong>Bulk</strong> L<br>
  <strong>Activate</strong> {% actionIcon "one" %} (manipulate)</p>
  <div class="stat-block appearance-block">
    <p class="appearance-label">Appearance</p>
    <p>A handful of pale, swollen beans pulled from the black mud of a bog and cooked until they split, still thick with marsh rot. They sit heavily in your gut, and what comes out of you afterward is a weapon.</p>
  </div>
  <p>For 1 minute, you give off a 5-foot aura of choking, rotten stench (olfactory). At the end of each of your turns, each other creature in the aura, your allies included, must attempt a Fortitude save, with the DC given by the tier. On a failure it's sickened, and more so on a critical failure. A creature that succeeds is immune to the stench for 1 minute. A creature that can't smell is unaffected.</p>

  <div class="stat-block-section"><span>Lesser</span><span>Item 1</span></div>
  <p><strong>Price</strong> 3 gp. DC 15. Failure: sickened 1. Critical failure: sickened 2.</p>

  <div class="stat-block-section"><span>Moderate</span><span>Item 3</span></div>
  <p><strong>Price</strong> 12 gp. DC 18. Failure: sickened 1. Critical failure: sickened 2.</p>

  <div class="stat-block-section"><span>Greater</span><span>Item 7</span></div>
  <p><strong>Price</strong> 70 gp. DC 23. Failure: sickened 2. Critical failure: sickened 3.</p>

  <div class="stat-block-section"><span>Major</span><span>Item 15</span></div>
  <p><strong>Price</strong> 1,300 gp. DC 34. Failure: sickened 2. Critical failure: sickened 3.</p>
</div>

<p>A <strong>snack</strong> is a small alchemical food that's eaten quickly. <a href="{{ 'quick-cooking' | articleUrl(collections.articles) | url }}">Quick Cooking</a> can create only snacks, and Bog Beans are one.</p>
