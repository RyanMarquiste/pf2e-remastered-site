---
layout: article.njk
uuid: 315a49aa-c9d5-4e06-b794-f51d98a66b6f
aliases: ["mouth-watering-bait"]
menu: culinarian-feats
title: "Mouth-Watering Bait"
category: Classes
class: culinarian
featLevel: 4
featPrereqs: ["Butcher Cuisine"]
featBrief: "After Create Food, draw enemies within 30 feet toward you."
date: 2026-12-07
summary: "A level 4 Butcher Culinarian feat: right after you use Create Food, you present the food as a bribe, and enemies that fail a Will save use their next action to approach you."
---

<div class="stat-block" id="mouth-watering-bait">
  <h4 class="stat-block-title">Mouth-Watering Bait <span class="stat-block-action">{% actionIcon "one" %} Feat 4</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Culinarian</span>
    <span class="trait">Emanation</span>
    <span class="trait">Flourish</span>
    <span class="trait">Mental</span>
    <span class="trait">Olfactory</span>
  </div>
  <p><strong>Prerequisites</strong> <a href="{{ 'butcher-cuisine' | articleUrl(collections.articles) | url }}">Butcher Cuisine</a></p>
  <p><strong>Requirements</strong> Your last action was <a href="{{ 'quick-cooking' | articleUrl(collections.articles) | url }}">Quick Cooking</a> to create an alchemical food item, and you are holding an alchemical food item in one hand</p>
  <p>Nothing draws a crowd like fresh meat held out on a knife.</p>
  <p>You dash a pinch of smoky salts over the food you just made, which brings out its flavor, and hold it up like a bribe, and the smell draws hungry creatures to you. Each enemy in a 30-foot emanation that can smell it attempts a Will save against your class DC. Creatures with the mindless trait are unaffected.</p>
  <p><strong>Success</strong> The enemy is unaffected.<br>
  <strong>Failure</strong> The enemy uses the first action of its next turn to Stride toward you, ending adjacent to you if it can. It won't move into obviously harmful terrain or a hazard, and if it can't reach you, it moves as far as it can.<br>
  <strong>Critical Failure</strong> As a failure, and the enemy is off-guard until the end of that turn.</p>
  <p>The food is still yours afterward.</p>
</div>

<p>This is a feat for the Culinarian, a battlefield cook class that is still being designed. Its weapons are covered by the <a href="{{ 'kitchen-armaments' | articleUrl(collections.articles) | url }}">Kitchen Armaments</a> feat.</p>
