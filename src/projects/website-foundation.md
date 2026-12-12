---
layout: layouts/project.njk
tags: project
title: A foundation for the work
description: A lightweight, accessible home for BBEAI’s projects, resources, and ideas.
projectType: Internal infrastructure
status: In development
year: 2026
order: 1
---
<h2 id="summary">Summary</h2>

This website establishes a shared structure for presenting Big Brain Elephant AI’s work. It brings project explanations, reusable resources, and contact information into a small static site.

<h2 id="context">Context & constraints</h2>

The site needs to run on GitHub Pages, remain inexpensive to maintain, and present substantive information without distracting visual effects. Content and navigation must work without JavaScript.

<h2 id="contribution">Our contribution</h2>

- Defined a common structure for project writeups and resources.
- Established an understated visual system with light and dark themes.
- Separated content, templates, and design settings for future maintenance.

<h2 id="approach">Approach</h2>

Markdown provides the content. Eleventy combines it with shared templates at build time. The output is ordinary HTML and CSS, with a small script to remember a visitor’s theme preference.

<figure class="flow-figure">
  <div class="build-flow"><span>Markdown<br><small>Content</small></span><b aria-hidden="true">→</b><span>Eleventy<br><small>Build</small></span><b aria-hidden="true">→</b><span>HTML + CSS<br><small>Website</small></span></div>
  <figcaption>Content and design come together at build time; the published site needs no application server.</figcaption>
</figure>

<h2 id="evidence">Evidence & results</h2>

The site itself is the working artifact. Shared navigation connects the project collection, resources, company information, and contact page. A build-time configuration controls colors, type, and spacing across all pages.

No performance or business outcome measurements are claimed for this initial version.

<h2 id="limitations">Limitations & status</h2>

The foundation is in development. The broader project portfolio and company narrative are still being prepared. This internal project illustrates the case-study structure; it is not a client engagement or an AI research result.

<h2 id="links">Links & artifacts</h2>

- [Website source on GitHub](https://github.com/bbeai-co/bbeai-co.github.io)
- [Project writeup guide](/resources/project-writeup/)
