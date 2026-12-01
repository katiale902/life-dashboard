# Private synchronized edition

Status: backend provisioning blocked by two-active-free-project limit. No existing project may be reused without explicit approval.

## Access
Disable public signup and anonymous sign-in before launch. Invite users through the Supabase admin dashboard. Use email authentication and restrict redirect URLs to the approved deployment. Never expose admin credentials or service-role keys in browser code.

## Persistence
Initially synchronize a versioned dashboard snapshot per authenticated user. Validate payloads before import and restore. Use optimistic revision checks to reject stale writes; never silently overwrite another device's changes. Keep local data scoped to the account, and require explicit consent before importing existing browser data into an account. Clear account-specific in-memory state on logout. Retain export and recovery options.

## Release gates
Test with two synthetic accounts and an unauthenticated client: cross-account reads, inserts, updates and deletes must fail. Verify invitation-only signup, session expiry, logout, concurrent edits, offline recovery and backup restore. No production personal data until these tests pass.

## Product scope
Personal use and invited friends only. No billing, advertising or public profiles. Prioritize daily planning, brain dump, goal milestones, routines and dated progress. PWA caches public application shell only, never authenticated responses.
