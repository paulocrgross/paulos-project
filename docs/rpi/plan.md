# Planning Phase

## User Logic Matrix
| Feature           | Regular User         | Blocked User           |
|-------------------|---------------------|------------------------|
| Login             | Success             | Denied: Account Blocked|
| Forgot Password   | Email Sent          | Denied: Generic Msg    |
| Product Purchase  | Enabled             | N/A                    |
| Session State     | Active              | Terminated             |

## Workflow
- Admin blocks user, enters reason
- Middleware checks status for all auth actions
- Password recovery guard checks status before sending email

## Diagram
- Admin → Block User → Enter Reason → Session Invalidation
- Auth Guard → Checks status → Allows/Denies access
