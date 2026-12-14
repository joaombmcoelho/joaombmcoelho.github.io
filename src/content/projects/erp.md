---
title: Express Retail Platform (ERP)
description: Object-oriented retail management CLI in Java with state serialization, dynamic order splitting and inventory tracking.
short: "Retail management CLI in Java"
year: 2026
icon: cart
kind: Coursework
status: ongoing
stack: [Java, OOP, CLI, UML]
order: 1
floats:
  - { src: /floats/erp_code.png, side: right, top: 110px, w: 172, note: "first big OOP project" }
  - { src: /floats/uml_making.png, side: left, top: 520px, w: 190, note: "UML at 2am" }
---
An object-oriented retail management command-line application built in Java for the Object-Oriented Programming course at Técnico.

## what it does

It handles inventory tracking, dynamic order splitting and state serialization, behind a command-line interface.

## architecture

The design is built to stay extensible, following the Open-Closed Principle: new behaviour is added by extending the model, not by editing what already works.

![UML](/images/erp_core.webp)

<!-- TODO: add UML diagram, e.g. ![Class diagram](../../assets/projects/erp-uml.png) -->
