---
layout: article.njk
uuid: ee41bbe8-b33d-479b-8874-a5fb1c79d4c7
aliases: ["heady-bouquet"]
menu: culinarian-feats
title: "Heady Bouquet"
category: Classes
class: culinarian
date: 2026-12-07
summary: "A level 4 Brewer Culinarian feat: right after you use Create Food, the aroma of the food or drink you hold fills the air, steadying your allies with tea or bolstering them with spirits."
---

<div class="stat-block" id="heady-bouquet">
  <h4 class="stat-block-title">Heady Bouquet <span class="stat-block-action">{% actionIcon "one" %} Feat 4</span></h4>
  <div class="stat-block-traits">
    <span class="trait">Culinarian</span>
    <span class="trait">Emanation</span>
    <span class="trait">Olfactory</span>
  </div>
  <p><strong>Prerequisites</strong> <a href="{{ 'brewer-cuisine' | articleUrl(collections.articles) | url }}">Brewer Cuisine</a></p>
  <p><strong>Requirements</strong> Your last action was <a href="{{ 'quick-cooking' | articleUrl(collections.articles) | url }}">Quick Cooking</a> to create an alchemical food item, and you are holding an alchemical food item in one hand</p>
  <p>The first sniff of a good drink is half of it.</p>
  <p>You swirl the food or drink in your hand and let its aroma bloom, filling a 30-foot emanation. Choose one aroma. You and each ally in the emanation benefit from it.</p>
  <ul>
    <li><strong>Tea</strong> A steeped, herbal scent that clears the head. Until the start of your next turn, you gain a +1 item bonus to Will saves and Perception checks. Each creature also reduces its frightened or stupefied value by 1, but a creature can benefit from this part only once per day.</li>
    <li><strong>Spirits</strong> A warm, boozy scent that puts fire in the belly. Each creature gains temporary Hit Points equal to the level of the food you hold plus your Intelligence modifier, which last 1 minute.</li>
  </ul>
  <p>These are item bonuses, so they stack with a status bonus such as the one from <a href="{{ 'rallying-hearth' | articleUrl(collections.articles) | url }}">Rallying Hearth</a>. You can use this action only as the very next action after you use Create Food, so you can make one bouquet for each food you make that way. The food is still yours afterward.</p>
</div>

<p>This is a feat for the Culinarian, a battlefield cook class that is still being designed. Its weapons are covered by the <a href="{{ 'kitchen-armaments' | articleUrl(collections.articles) | url }}">Kitchen Armaments</a> feat.</p>
