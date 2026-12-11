---
layout: article.njk
uuid: e7651d8c-8ba9-47fc-9abc-df431fe6db13
aliases: ["slosh"]
menu: culinarian-feats
title: "Slosh"
category: Classes
class: culinarian
featLevel: 2
featPrereqs: ["Brewer Cuisine"]
featBrief: "Load a Cuisine weapon with a brew, so its hits splash the brew's drawback on targets."
date: 2026-12-07
summary: "A level 2 Brewer Culinarian feat: pour a brew into a Cuisine weapon instead of drinking it, and for 10 rounds each hit can splash the brew's drawback on the target."
---

<div class="stat-block" id="slosh">
  <h4 class="stat-block-title">Slosh <span class="stat-block-action">{% actionIcon "one" %} Feat 2</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Culinarian</span>
    <span class="trait">Manipulate</span>
  </div>
  <p><strong>Prerequisites</strong> <a href="{{ 'brewer-cuisine' | articleUrl(collections.articles) | url }}">Brewer Cuisine</a></p>
  <p><strong>Requirements</strong> You're holding one of your Cuisine weapons and an alchemical consumable with the <a href="{{ 'grog' | articleUrl(collections.articles) | url }}">brew</a> trait</p>
  <p>A little of the good stuff goes a long way, especially into the wrong mouth.</p>
  <p>You pour the brew into your Cuisine weapon, a vessel, instead of drinking it. The brew is used up, and you gain none of its benefit or its drawback. For 10 rounds the weapon is loaded. Whenever you hit a creature with it, a little of the brew splashes into its mouth or its wounds, or soaks into it, and the creature attempts a basic Fortitude save. The DC depends on the brew's level: 15 for a level 1 brew, 18 for level 3, 23 for level 7 and 34 for level 15. On a success or a critical success it is unaffected. On a failure or a critical failure it suffers the brew's spilled effect, below, for a number of rounds equal to your Intelligence modifier (minimum 1). If it already suffers that effect from the weapon, the duration is set back to that number instead, so a later hit can keep it going. The effect never gets stronger.</p>
  <p>A weapon holds one brew at a time, and pouring another into it replaces the first. You can load more than one weapon, each with a different brew, but each one costs its own brew and its own action.</p>
  <p><strong>Spilled effects</strong></p>
  <ul>
    <li><strong>Grog</strong> The creature takes persistent poison damage equal to one drink: 1d4 for a level 1 brew, 1d6 for level 3, 2d6 for level 7 and 4d6 for level 15. Persistent damage follows its usual rules instead of lasting a number of rounds, and doesn't stack.</li>
    <li><strong>Society Wine</strong> The creature is stupefied 1.</li>
    <li><strong>Silence Tea</strong> The creature can't use language to communicate, and it can't use abilities or effects with the linguistic trait.</li>
    <li><strong>Black Bile Rum</strong> The creature is drained 1. The drinker's hour of drained doesn't apply.</li>
    <li><strong>Lunar Wine</strong> The creature is dazzled, in place of the sleep the drinker risks.</li>
    <li><strong>Spirit Tea</strong> The creature takes a -1 status penalty to all saving throws and persistent spirit damage equal to one drink: 1d4 for a level 1 brew, 1d6 for level 3, 2d6 for level 7 and 3d6 for level 15.</li>
  </ul>
  <p>Slosh works with any Cuisine weapon, and it adds to <a href="{{ 'brewer-cuisine' | articleUrl(collections.articles) | url }}">Bad Brew</a> rather than replacing it.</p>
</div>

<p>This is a feat for the Culinarian, a battlefield cook class that is still being designed. Its weapons are covered by the <a href="{{ 'kitchen-armaments' | articleUrl(collections.articles) | url }}">Kitchen Armaments</a> feat.</p>
