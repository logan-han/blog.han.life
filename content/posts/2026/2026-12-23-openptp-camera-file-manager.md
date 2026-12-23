---
title: OpenPTP, a File Manager for Cameras
date: 2026-12-23
description: "A free, open source app for macOS and Linux that copies, moves, culls and crops the photos on a camera over USB."
tags: ["side-projects", "apple", "linux"]
---

Plenty of cameras, my Ricoh GR IV included, don't show up as a drive when you plug them in. Windows handles that in File Explorer, but on a Mac the choice is Image Capture or Photos, which are both importers. I wanted something closer to a file manager, so I built one. Think [OpenMTP](https://github.com/ganeshrvel/openmtp), but for cameras.

{{< img src="images/openptp-grid.png" alt="OpenPTP showing the photos on a camera in one grid, with three selected and Copy, Move and Delete buttons underneath" >}}

It shows everything on the camera in one grid, newest first. You can preview photos full screen, copy or move them across, delete the bad ones and crop before saving. No accounts and no telemetry.

Move and Delete have only been tested on a simulated camera so far, so try them on photos you don't mind losing first.

🔗 Download it here: https://github.com/logan-han/openptp/releases/latest

💻 Source code on GitHub: https://github.com/logan-han/openptp
