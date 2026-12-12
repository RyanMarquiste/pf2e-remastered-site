---
layout: article.njk
uuid: 84ca170f-52ef-4d84-98f4-a24497105821
aliases: ["confection-cuisine"]
menu: culinarian-cuisines
title: "Confection Cuisine"
category: Classes
class: culinarian
date: 2026-12-07
summary: "A Culinarian class feature: the Confection Cuisine gives the Frosting and Sugar Rush actions and, from level 11, cold resistance equal to half your level."
---

<div class="stat-block" id="confection-cuisine">
  <h4 class="stat-block-title">Confection Cuisine <span class="stat-block-action">Class Feature 1</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Culinarian</span>
  </div>
  <p>Sweet, cold and precise, your craft is as much art as appetite.</p>
  <p>Your Cuisine is the Confection's. You gain the Frosting action below and the <a href="{{ 'sugar-rush' | articleUrl(collections.articles) | url }}">Sugar Rush</a> action.</p>
  <p><strong>Cuisine Weapons</strong> Below are listed your cuisine weapons that you have specialized training in. Many of your Cuisine features and feats may be applied only to your cuisine weapons.</p>
  <ul>
    <li>rolling pin</li>
    <li>whisk</li>
    <li>ice pick</li>
  </ul>
  <p><strong>Food Focus</strong> Sweet. You favor foods with the sweet trait, which your Cuisine's ability <a href="{{ 'sugar-rush' | articleUrl(collections.articles) | url }}">Sugar Rush</a> works with.</p>
  <p><strong>Improved Frosting</strong> <em>(5th level)</em> Whenever you hit a creature with one of your Cuisine weapons while Frosting lasts, not only when you critically hit, the creature is clumsy 1 for the rest of the duration, but it can attempt a basic Fortitude save against your class DC to negate it. On a success or a critical success it is unaffected, and it is immune to this effect from you until Frosting ends.</p>
  <p><strong>Cold Resistance</strong> At 11th level, you gain cold resistance equal to half your level.</p>
</div>

<div class="stat-block" id="frosting">
  <h4 class="stat-block-title">Frosting <span class="stat-block-action">{% actionIcon "one" %}</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Culinarian</span>
    <span class="trait">Manipulate</span>
  </div>
  <p><strong>Requirements</strong> You are wielding one of your Cuisine weapons</p>
  <p>You coat your weapon in a frosting that freezes on contact. For a number of rounds equal to your Intelligence modifier (minimum 1), your Strikes with your Cuisine weapons deal extra cold damage: 1d4 from level 1, 1d6 from level 5, 2d4 from level 11, and 2d6 from level 15. This is immediate damage, not persistent. Using Frosting again refreshes it and doesn't stack with itself.</p>
  <p><strong>Critical Hit</strong> When you critically hit a creature with one of your Cuisine weapons while Frosting lasts, the creature is clumsy 1 for the rest of the duration.</p>
</div>

<p>This is a feature for the Culinarian, a battlefield cook class that is still being designed. Its weapons are covered by the <a href="{{ 'kitchen-armaments' | articleUrl(collections.articles) | url }}">Kitchen Armaments</a> feat.</p>
