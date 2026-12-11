---
layout: article.njk
uuid: c35797b3-d9b6-4690-a93c-82f386726690
aliases: ["hearth-cuisine"]
menu: culinarian-cuisines
title: "Hearth Cuisine"
category: Classes
class: culinarian
date: 2026-12-07
summary: "A Culinarian class feature: the Hearth Cuisine gives the Heat Up action and, from level 11, fire resistance equal to half your level."
---

<div class="stat-block" id="hearth-cuisine">
  <h4 class="stat-block-title">Hearth Cuisine <span class="stat-block-action">Class Feature 1</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Culinarian</span>
  </div>
  <p>Fire is a friend, and every friend deserves a good meal.</p>
  <p>Your Cuisine is the Hearth's. You gain the Heat Up action below.</p>
  <p><strong>Cuisine Weapons</strong> Below are listed your cuisine weapons that you have specialized training in. Many of your Cuisine features and feats may be applied only to your cuisine weapons.</p>
  <ul>
    <li>skillet</li>
    <li>cookpot</li>
    <li>spit</li>
  </ul>
  <p><strong>Food Focus</strong> Hearty. You favor foods with the hearty trait, which your Cuisine's feat <a href="{{ 'comfort-food' | articleUrl(collections.articles) | url }}">Comfort Food</a> works with.</p>
  <p><strong>Improved Heat Up</strong> <em>(5th level)</em> Whenever you hit a creature with one of your Cuisine weapons while Heat Up lasts, not only when you critically hit, the creature is off-guard for the rest of the duration, but it can attempt a basic Fortitude save against your class DC to negate it. On a success or a critical success it is unaffected, and it is immune to this effect from you until Heat Up ends.</p>
  <p><strong>Fire Resistance</strong> At 11th level, you gain fire resistance equal to half your level.</p>
</div>

<div class="stat-block" id="heat-up">
  <h4 class="stat-block-title">Heat Up <span class="stat-block-action">{% actionIcon "one" %}</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Culinarian</span>
    <span class="trait">Manipulate</span>
  </div>
  <p><strong>Requirements</strong> You are wielding one of your Cuisine weapons</p>
  <p>You hold your weapon to the fire until it glows. The weapon gains the fire trait for the duration, so it can set creatures aflame with <a href="{{ 'kindling-expert' | articleUrl(collections.articles) | url }}">Kindling Expert</a>. For a number of rounds equal to your Intelligence modifier (minimum 1), your Strikes with your Cuisine weapons deal extra fire damage: 1d4 from level 1, 1d6 from level 5, 2d4 from level 11, and 2d6 from level 15. This is immediate damage, not persistent. Using Heat Up again refreshes it and doesn't stack with itself.</p>
  <p><strong>Critical Hit</strong> When you critically hit a creature with one of your Cuisine weapons while Heat Up lasts, the creature is off-guard for the rest of the duration.</p>
</div>

<p>This is a feature for the Culinarian, a battlefield cook class that is still being designed. Its weapons are covered by the <a href="{{ 'kitchen-armaments' | articleUrl(collections.articles) | url }}">Kitchen Armaments</a> feat.</p>
