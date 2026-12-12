---
layout: article.njk
uuid: 4916ae27-ff3c-48e6-b266-741704835481
aliases: ["brewer-cuisine"]
menu: culinarian-cuisines
title: "Brewer Cuisine"
category: Classes
class: culinarian
date: 2026-12-07
summary: "A Culinarian class feature: the Brewer Cuisine gives the Bad Brew and Hits the Spot actions and, from level 11, poison resistance equal to half your level."
---

<div class="stat-block" id="brewer-cuisine">
  <h4 class="stat-block-title">Brewer Cuisine <span class="stat-block-action">Class Feature 1</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Culinarian</span>
  </div>
  <p>Everything is better in a glass, including the fight.</p>
  <p>Your Cuisine is the Brewer's. You gain the Bad Brew action below and the <a href="{{ 'hits-the-spot' | articleUrl(collections.articles) | url }}">Hits the Spot</a> action.</p>
  <p><strong>Cuisine Weapons</strong> Below are listed your cuisine weapons that you have specialized training in. Many of your Cuisine features and feats may be applied only to your cuisine weapons.</p>
  <ul>
    <li>tankard</li>
    <li>kettle</li>
    <li>keg</li>
  </ul>
  <p><strong>Food Focus</strong> Brew. You favor consumables with the brew trait, which your Cuisine's ability <a href="{{ 'hits-the-spot' | articleUrl(collections.articles) | url }}">Hits the Spot</a> works with.</p>
  <p><strong>Improved Bad Brew</strong> <em>(5th level)</em> Whenever you hit a creature with one of your Cuisine weapons while Bad Brew lasts, not only when you critically hit, the creature is sickened 1 for the rest of the duration, but it can attempt a basic Fortitude save against your class DC to negate it. On a success or a critical success it is unaffected, and it is immune to this effect from you until Bad Brew ends.</p>
  <p><strong>Poison Resistance</strong> At 11th level, you gain poison resistance equal to half your level.</p>
</div>

<div class="stat-block" id="bad-brew">
  <h4 class="stat-block-title">Bad Brew <span class="stat-block-action">{% actionIcon "one" %}</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Culinarian</span>
    <span class="trait">Manipulate</span>
  </div>
  <p><strong>Requirements</strong> You are wielding one of your Cuisine weapons</p>
  <p>You fill your held vessel with a bad brew that splashes on enemies with each attack. For a number of rounds equal to your Intelligence modifier (minimum 1), your Strikes with your Cuisine weapons deal extra poison damage: 1d4 from level 1, 1d6 from level 5, 2d4 from level 11, and 2d6 from level 15. This is immediate damage, not persistent. Using Bad Brew again refreshes it and doesn't stack with itself.</p>
  <p><strong>Critical Hit</strong> When you critically hit a creature with one of your Cuisine weapons while Bad Brew lasts, the creature is sickened 1 for the rest of the duration.</p>
</div>

<p>This is a feature for the Culinarian, a battlefield cook class that is still being designed. Its weapons are covered by the <a href="{{ 'kitchen-armaments' | articleUrl(collections.articles) | url }}">Kitchen Armaments</a> feat.</p>
