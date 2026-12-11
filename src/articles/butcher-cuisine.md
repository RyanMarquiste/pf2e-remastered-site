---
layout: article.njk
uuid: a06dac80-aace-4809-8cf6-ecf981ee9af1
aliases: ["butcher-cuisine"]
menu: culinarian-cuisines
title: "Butcher Cuisine"
category: Classes
class: culinarian
date: 2026-12-07
summary: "A Culinarian class feature: the Butcher Cuisine gives the Hone action and, from level 11, slashing resistance equal to half your level."
---

<div class="stat-block" id="butcher-cuisine">
  <h4 class="stat-block-title">Butcher Cuisine <span class="stat-block-action">Class Feature 1</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Culinarian</span>
  </div>
  <p>Everything has a grain, a joint or a seam, and you know just where to cut. Yours is the craft of preparation, breaking down meat and vegetables alike, ready for the pot or the roasting fire.</p>
  <p>Your Cuisine is the Butcher's. You gain the Hone action below.</p>
  <p><strong>Cuisine Weapons</strong> Below are listed your cuisine weapons that you have specialized training in. Many of your Cuisine features and feats may be applied only to your cuisine weapons.</p>
  <ul>
    <li>cleaver</li>
    <li>chef's knife</li>
    <li>tenderizer</li>
  </ul>
  <p><strong>Food Focus</strong> Savory. You favor foods with the savory trait, which your Cuisine's feat <a href="{{ 'savage-appetite' | articleUrl(collections.articles) | url }}">Savage Appetite</a> works with.</p>
  <p><strong>Improved Hone</strong> <em>(5th level)</em> Whenever you hit a creature with one of your Cuisine weapons while Hone lasts, not only when you critically hit, the creature is enfeebled 1 for the rest of the duration, but it can attempt a basic Fortitude save against your class DC to negate it. On a success or a critical success it is unaffected, and it is immune to this effect from you until Hone ends.</p>
  <p><strong>Slashing Resistance</strong> At 11th level, you gain slashing resistance equal to half your level.</p>
</div>

<div class="stat-block" id="hone">
  <h4 class="stat-block-title">Hone <span class="stat-block-action">{% actionIcon "one" %}</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Culinarian</span>
    <span class="trait">Manipulate</span>
  </div>
  <p><strong>Requirements</strong> You are wielding one of your Cuisine weapons</p>
  <p>You whet the edge of your weapon, or sharpen its studs. For a number of rounds equal to your Intelligence modifier (minimum 1), your Strikes with your Cuisine weapons deal extra bleed damage: 1d4 from level 1, 1d6 from level 5, 2d4 from level 11, and 2d6 from level 15. This is immediate damage, not persistent. Using Hone again refreshes it and doesn't stack with itself. A creature immune to bleed damage takes none of the extra damage, so the Butcher is a poor match for a statue or a ghost.</p>
  <p><strong>Critical Hit</strong> When you critically hit a creature with one of your Cuisine weapons while Hone lasts, the creature is enfeebled 1 for the rest of the duration.</p>
</div>

<p>This is a feature for the Culinarian, a battlefield cook class that is still being designed. Its weapons are covered by the <a href="{{ 'kitchen-armaments' | articleUrl(collections.articles) | url }}">Kitchen Armaments</a> feat.</p>
