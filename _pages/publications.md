---
layout: page
permalink: /publications/
title: publications
description: # publications in reversed chronological order.
nav: true
nav_order: 1
section_nav: years
section_nav_from: 2020
---

<!-- Bibsearch Feature {% include bib_search.liquid %} -->

<!-- All publications in one list, grouped by year (newest first). The year
     headings come from jekyll-scholar (scholar.group_by in _config.yml); the
     section menu above lists them. The buttons filter by the pubtype field. -->
{% include pub_filters.liquid %}

<div class="publications">

{% bibliography %}

</div>
