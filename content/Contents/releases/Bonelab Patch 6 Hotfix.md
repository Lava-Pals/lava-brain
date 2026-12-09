---
categories:
  - "[[Bonelab]]"
  - "[[Releases]]"
---
**Game Changelog**

- Fixed security exploit
- Fixed unity RCE security bug
- Fixed container yard void capsule stuck bug
- Fixed AssetWarehouse pallet loading (Pallet names ending in "pallet" would break)

**SDK Changelog**

- Upgraded UltEvents features
  - UltEvents 3
  - Operators
  - Accessors
  - Reflectors
  - Data Holders
   - Performance improvements
- Fixed assetwarehouse.load / assetwarehouse.reload console commands
- Remove AWSpawner
- Fix SampleScene GUID not rerolling (Resulting in level load conflicts)