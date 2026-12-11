---
title: Scrabble Game & Agent
description: A full Scrabble engine in Python for humans and bots, with a move-search AI agent across three difficulty levels.
short: "Scrabble engine and AI in Python"
year: 2025
icon: grid
kind: Coursework
stack: [Python, Algorithms, AI]
repo: https://github.com/joaombmcoelho/Scrabble2-FP
order: 4
floats:
  - { src: /floats/fp_code.png, side: left, top: 110px, w: 160, note: "word check algorithms" }
  - { src: /floats/fp_output.png, side: right, top: 520px, w: 190, note: "Scrabble output" }
---
A Scrabble CLI game in Python for 2 to 4 players, human or bot, with three difficulty levels.

## engine

Board and move validation, plus a Fisher-Yates shuffle driven by a custom xorshift algorithm.

## agent

A move-search agent evaluates and scores candidate plays across the board.

<!-- TODO: add a gameplay screenshot -->
