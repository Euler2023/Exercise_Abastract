<%*
const topicLabels = [
  "Group Theory",
  "Ring Theory",
  "Field Theory",
  "Linear Algebra",
  "Module Theory",
  "Galois Theory",
  "Representation Theory",
  "Modular Forms",
  "Arithmetic Geometry",
  "Set Theory and Foundations"
];
const topicValues = [
  "group-theory",
  "ring-theory",
  "field-theory",
  "linear-algebra",
  "module-theory",
  "galois-theory",
  "representation-theory",
  "modular-forms",
  "arithmetic-geometry",
  "set-theory"
];
const topic = await tp.system.suggester(topicLabels, topicValues, true, "Select a topic");
const difficulty = await tp.system.suggester(
  ["Beginner", "Intermediate", "Advanced"],
  ["beginner", "intermediate", "advanced"],
  true,
  "Select a difficulty"
);
-%>
---
title: "<% tp.file.title %>"
topic: <% topic %>
difficulty: <% difficulty %>
status: not-started
tags:
  - exercise
  - <% topic %>
source:
created: <% tp.date.now("YYYY-MM-DD") %>
---

# <% tp.file.title %>

## Problem Statement

> [!question] Exercise
> State the problem here.

<!-- If the question refers to an earlier passage, add its verified hypotheses, notation, result and printed/PDF locator above. -->

## Hints

> [!hint]- Hint 1
> First hint here.

> [!hint]- Hint 2
> Second hint here.

## Solution

> [!success]- Solution
> ### Approach
> Identify the key step for this problem.
>
> ### Proof
> Derive the result for each part and identify imported results.
>
> $$
> \text{Mathematical expressions here}
> $$

## Related Concepts

- [[<% tp.file.cursor(1) %>]]
- [[<% tp.file.cursor(2) %>]]

<!-- Include this section only when a related exercise has been verified.
## Related Exercises

Use a vault-relative link with the exercise ID as alias and one sentence on the shared method or the difference in hypotheses.
-->

## Notes

Additional notes or alternative approaches.
