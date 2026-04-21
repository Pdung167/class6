# Firestore Security Specification - Knight Academy

## Data Invariants
1. **User Identity Binding**: A user document at `/users/{userId}` can only be accessed or modified by the user with the corresponding `request.auth.uid`.
2. **Structural Integrity**: All user documents must maintain a consistent set of fields (level, xp, hp, inventory, equipped, etc.) to ensure progression logic works.
3. **Stat Guarding**: Player stats (level, xp) can only move in positive directions (or reset to 1/0 on death/prestige, though not implemented yet).
4. **Item Integrity**: Items in the `inventory` must have an `instanceId`, `itemId`, and a valid `rarity`.
5. **Slot Mapping**: The `equipped` map must only contain valid `EquipmentSlot` keys (implicitly strings in rules).

## The "Dirty Dozen" Payloads (Denial Expected)
1. **Identity Spoofing**: Attempt to write to `/users/other-user-id`.
2. **Shadow Field Injection**: Adding `isAdmin: true` to the user profile.
3. **Level Skipping**: Sending `level: 99` during initial creation.
4. **Invalid Rarity**: Adding an item with `rarity: 'god-tier'`.
5. **Massive Payload**: Sending a 1MB string in `displayName`.
6. **Negative Star Points**: Sending `starPoints: -100`.
7. **Negative HP**: Sending `hp: -50`.
8. **Broken Structure**: Removing the `inventory` list entirely during update.
9. **Malicious ID**: Using a document ID with symbols like `../scripts/hacker`.
10. **Type Mismatch**: Sending `level: "high"`.
11. **Star Points Inflation**: (Hard to block perfectly without server-timing, but we validate integer types).
12. **Orphaned Chapter**: Adding a `completedChapters` ID that doesn't follow string pattern rules.

## Security Constraints
- `rules_version = '2';`
- `isValidId(userId)` check on all path variables.
- `isOwner(userId)` master gate.
- `isValidUser(data)` helper for all writes.
- `affectedKeys().hasOnly()` for granular updates where applicable (or `hasAny` for profile blobs).
