---
categories:
  - "[[Bonelab Scripts]]"
  - "[[Bonelab]]"
---
![[PlayerHealthDecorator.png]]

The **Player Health Decorator** is a type of [[Decorator Scripts||decorator script]] that configures the mortality of the player. It also includes an [[UltEvent]] to be invoked upon the player's death.

To setup, add the component to your Player Marker GameObject and set the Player Marker reference, then choose your options:

| Member                    | Description                                                                                                                                                              | Notes                                                                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Reload Level On Death** | Determines whether the current level is reloaded when the player dies.                                                                                                   | Enabled by default for mod levels.                                                                                                               |
| **Health Mode**           | Specifies how the player's health and death behaviour are handled.                                                                                                       | See the **Health Mode** table below.                                                                                                             |
| **Death Time**            | The amount of scaled time, in seconds, after the player runs out of health during which they enter slow motion and have a chance to revive themselves by killing an NPC. | Defaults to **5 seconds**. Primarily applies when **Health Mode** is set to **Mortal**.                                                          |
| **On Player Death()**     | An [[UltEvents\|UltEvent]] invoked when the player dies.                                                                                                                 | Can be used to increment a death counter, load another level, respawn NPCs, or trigger any other desired behaviour. May be left blank if unused. |

> [!WARNING]
> Instant Death mode is broken as of Patch 6, causing the player to become immortal after the first death. As a workaround, you may use Mortal mode with a short Death Time.

The Player Health Decorator applies the rotation of the Player Marker to the spawn direction. This is useful for spawning the player facing directions other than Y0, but causes weird behaviour if the player marker is rotated on the X or Z axis.