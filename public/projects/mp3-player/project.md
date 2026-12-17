---
title: Mp3 Player
date: 2025-11-15
dateDisplay: November 2025
stationName: Native Bridge Junction
context: null
liveUrl: null
repoUrl: https://github.com/rehanmollick/Mp3-Player
description: >-
  Native Android audio player that demonstrates TypeScript-to-Java bridging
  via React Native's Native Modules API. The audio player is the excuse;
  the bridge is the point. Built bare-workflow (no Expo) so the native
  module pattern actually applies.
tags:
  - mobile
  - android
  - react-native
  - native-bridge
  - internship
techStack:
  - name: React Native (bare, no Expo)
    reason: Expo Go blocks custom native modules. The whole project needed them.
  - name: Java (Android)
    reason: Wraps Android's MediaPlayer in a custom React Native module.
  - name: TypeScript
    reason: Type-safe wrapper so JS never has to think about Java's calling conventions.
  - name: React Native Native Modules API
    reason: The actual JS ↔ Java bridge. @ReactMethod on Java, NativeModules on JS.
# Built and run on an Android emulator (API 36), playing a test tone from
# /sdcard/Download through the custom Java MediaPlayer module.
slides:
  - { src: player.webp, alt: "Mp3 Player on Android, two screens: ready to play test.mp3 from the Downloads folder, then playing it with the progress bar at 0:19 of 0:45 and the status reporting 'Started playing' back from the native Java module." }
---
