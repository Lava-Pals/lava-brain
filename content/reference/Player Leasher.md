---
categories:
  - "[[Bonelab Scripts]]"
  - "[[Bonelab]]"
---
![[PlayerLeasher.png]]

The **Player Leasher** script restricts the player's [[Rig Manager||rig]] from moving a certain range from the Player Marker. This is used in level **00 - Main Menu**.

## Setup

First, add the component to the Player Marker GameObject and set the Player Marker reference. Then, set the minimum and maximum leash distances (in meters).

The **Min_leash** is the radius within which the player can move freely. The **Max_leash** is the radius at which the player is fully restricted. As the player moves beyond the minimum distance, they will feel more and more resistance until reaching the maximum distance.