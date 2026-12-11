---
title: CloudIST VM Simulator
description: A data center simulator in C that allocates virtual machines and processes concurrent requests under strict CPU and memory limits.
short: "VM data center simulator in C"
year: 2026
icon: cloud
kind: Coursework
status: ongoing
stack: [C, Multithreading, Linux, POSIX]
order: 2
floats:
  - { src: /floats/cloudist_output.png, side: left, top: 100px, w: 190, note: "Server-Client" }
  - { src: /floats/cloudist_code.png, side: right, top: 540px, w: 160, note: "threads" }
---
A data center simulator written in C for the Operating Systems course, managing virtual machine allocation and execution.

## concurrency

Concurrent requests are processed with multithreading and synchronization.

## isolation

Applications run in isolated processes (`fork`, `exec`) under strict CPU and memory limits, using POSIX system calls and file system APIs.

<!-- TODO: add a diagram of the request flow -->
