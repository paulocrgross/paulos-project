# Implementation Phase

## Database
- Add `status` (Enum: ACTIVE, BLOCKED, etc.) and `block_reason` fields to User table

## Login Logic
- Check user status before password verification
- Blocked users receive error and are logged

## Forgot Password Logic
- Unified response for blocked/non-existent users
- Only ACTIVE users receive reset email

## Session Invalidation
- Revoke sessions immediately when user is blocked

## Pseudo-code
See paulos-project-rpi.md for detailed pseudo-code for login, forgot password, and admin block actions.
