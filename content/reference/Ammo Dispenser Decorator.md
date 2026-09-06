---
categories:
  - "[[Bonelab]]"
  - "[[Extended SDK]]"
  - "[[Bonelab Scripts]]"
  - "[[Decorator Scripts]]"
---
![[AmmoDispenserDecorator.png]]

The [[Bullet Banker]], the ammo dispenser used in [[Bonelab]], can be configured for Tac-Trial-style mod levels and other scenarios where the amount of ammunition available to the player needs to be limited.

## Setup

Create a [[Crate Spawner]] using the **Bullet Banker** spawnable, then add the **Ammo Dispenser Decorator** component to the GameObject.

Configure the component as needed using the properties below.

## Ammo Box Capacities

| Ammo type | Rounds per box |
| --------- | -------------: |
| Light     |             40 |
| Medium    |             60 |
| Heavy     |             15 |

## Members

| Member              | Description                                                               | Notes                                                                                                                                                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Infinite Light**  | If set, an unlimited number of Light ammo boxes can be dispensed.         | When enabled, **Count Light** is ignored.                                                                                                                                                                                                                                  |
| **Infinite Medium** | If set, an unlimited number of Medium ammo boxes can be dispensed.        | When enabled, **Count Medium** is ignored.                                                                                                                                                                                                                                 |
| **Infinite Heavy**  | If set, an unlimited number of Heavy ammo boxes can be dispensed.         | When enabled, **Count Heavy** is ignored.                                                                                                                                                                                                                                  |

| **Count Light**  | The number of Light ammo boxes that can be dispensed.  | Only applies when **Infinite Light** is disabled.  |
| ---------------- | ------------------------------------------------------ | -------------------------------------------------- |
| **Count Medium** | The number of Medium ammo boxes that can be dispensed. | Only applies when **Infinite Medium** is disabled. |
| **Count Heavy**  | The number of Heavy ammo boxes that can be dispensed.  | Only applies when **Infinite Heavy** is disabled.  |

| **Rate Single** | Determines whether ammo boxes are dispensed individually or continuously. | Enabled - One ammo box is dispensed per button press.<br><br>Disabled - Boxes are dispensed continuously while the button is held, until the available supply is exhausted. <br><br>The player can change this during gameplay using the toggle on the back of the Bullet Banker. |
| --------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
