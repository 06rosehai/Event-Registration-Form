# Registration form: test inputs

Type each input and check the result. Your rules may differ slightly; write your rules in the README and test them.

## Email (rule: something@something.something)
| Input | Expected |
|---|---|
| aarav@example.com | valid |
| aarav.sharma+events@example.co.in | valid |
| aarav@example | invalid with your own rule (note: the browser's built-in type="email" check accepts it, so add your own check) |
| aarav.example.com | invalid: no @ |
| aarav@@example.com | invalid |
| (empty) | "Email is required" |
| "  aarav@example.com  " (spaces around) | trim spaces first, then valid |

## Phone (rule: exactly 10 digits)
| Input | Expected |
|---|---|
| 0123456789 | valid |
| 012345678 | invalid: 9 digits |
| 01234567890 | invalid: 11 digits |
| 01234 56789 | invalid, or remove spaces first if your rule allows it (say which) |
| 012345678a | invalid: a letter |
| (empty) | "Phone is required" |

(These test numbers start with 0 so they cannot be anyone's real mobile number.)

## Other fields
| Field | Test | Expected |
|---|---|---|
| Name | empty, or only spaces | "Name is required" |
| Name | Ananya Iyer | valid |
| Year of study | the placeholder option "Choose your year" | "Choose your year of study" |
| Workshop | none chosen | "Choose a workshop" |
| Terms | not ticked | "Please accept the terms" |

## Behaviour
- [ ] Each error appears next to its field, says how to fix it, and is linked to the input (aria-describedby).
- [ ] Errors use text and an icon, not only a red colour.
- [ ] On submit with errors, focus moves to the first field with an error.
- [ ] When everything is valid, a confirmation summary appears and the page does not reload (event.preventDefault()).
- [ ] The whole form works with the keyboard: Tab order follows the visual order, and focus is always visible.
