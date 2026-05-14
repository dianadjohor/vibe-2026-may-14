# Project Blueprint

## Overview

This project is a modern, responsive web application that features a Random Number Generator with a beautifully designed Day/Night UI theme. It leverages modern web standards (Baseline) and CSS features for a high-quality user experience.

## Implemented Features

### Initial Setup
- `index.html`: The main HTML file.
- `style.css`: The main stylesheet.
- `main.js`: The main JavaScript file.

### Random Number Generator
- **Goal:** Create a feature that allows the user to generate a random number by clicking a button.
- **Implementation:** Uses `Math.random()` to generate values and updates the DOM dynamically.

### Day/Night UI Theme
- **Goal:** Provide a visually stunning experience with light and dark modes.
- **Design:** Modern card-based UI, expressive typography, and smooth transitions.
- **Theming:** CSS variable-driven using `oklch()` color spaces for vibrancy.
- **Persistence:** Remembers user theme preference using `localStorage`.
- **System Preference:** Respects system-level light/dark mode settings.

## Current Plan

### Feature: Day/Night Theme Implementation

- **Goal:** Complete the UI overhaul and implement the theme switching logic.
- **Steps:**
    - Redesign `index.html` with a modern structure and theme toggle.
    - Rewrite `style.css` using modern CSS (layers, logical properties, variables).
    - Enhance `main.js` with theme management logic.
