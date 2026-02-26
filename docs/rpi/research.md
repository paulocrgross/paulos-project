# Research Phase

## Objective
Define technical requirements, edge cases, and security considerations for user account blocking and management.
Target: https://www.saucedemo.com/

## Key Points
- Status field in User schema (ACTIVE, BLOCKED, etc.)
- Block reason for admin audit
- Entry points: Login, Forgot Password, Session handling
- Security: Prevent user enumeration, session invalidation

## Questions
- What triggers a block?
- How is block reason stored and displayed?
- What happens to active sessions when blocked?

## References
- See paulos-project-rpi.md for detailed workflow and pseudo-code.
