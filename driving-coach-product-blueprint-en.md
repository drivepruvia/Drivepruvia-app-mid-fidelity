# Parent–Teen Driving Coach — US Product Blueprint

## Product promise

Turn a state driving guide into an editable, trackable practice curriculum that helps a parent answer four questions:

1. What does my teen need to learn?
2. What should we practice today?
3. How should I teach and assess it?
4. Are we ready for the road test and independent driving?

The primary user is the parent or supervising adult. The teen is the learner being coached and assessed.

## Knowledge structure

Every knowledge item is labeled by importance and purpose.

### 1. Required

Skills or knowledge required by the state, commonly assessed on the road test, or necessary before progressing safely. Examples:

- Pre-drive safety routine and vehicle controls
- Starting, stopping, steering, and backing
- Turns, lane position, visual search, and intersections
- Parking and turnabouts
- Lane changes, multi-lane roads, city driving, and expressways
- State-required supervised driving hours and night hours

Required items may be moved to a later Drive, but cannot be deleted from the overall Curriculum or counted as complete without an assessment.

### 2. Foundations

Recommended knowledge that supports safe daily practice but may not be a discrete road-test item. Examples:

- Parent coaching language
- Commentary driving
- Vehicle reference points
- Mirror setup, tire checks, and safety technology
- Route planning and selecting an appropriate practice environment

Foundations can be added, removed, or repeated inside an individual Drive.

### 3. Optional scenarios

Special situations and response playbooks. Examples:

- Heavy rain, fog, snow, strong wind, glare, and hydroplaning
- Drowsy or distracted driving
- ABS emergency braking and off-road recovery
- Tire failure, crashes, and approaching emergency vehicles

These do not block normal curriculum completion unless a state explicitly requires them. They can be learned as reference content or added to a safe simulation/practice session.

## Core information architecture

Use four primary destinations:

- **Home** — the next suggested Drive, quick actions, hours snapshot, and Curriculum entry
- **Progress** — hours, mastery, coverage, and readiness
- **Guide** — searchable driving skills, parent coaching, road-test knowledge, vehicle basics, and scenarios
- **Profile** — state, permit/license stage, teen, vehicles, and scheduling preferences

Curriculum is a shared planning object rather than a bottom-navigation destination. Home provides a lightweight view and editing for the next Drive; Progress provides access to the full Curriculum and longer-term planning. The Scenario Playbook remains globally searchable and is also available inside Guide.

Scenario Help is a low-frequency, high-stress global entry point rather than a required Curriculum module. It has two modes: **Happening now**, which shows only immediate safety actions and reminds the driver not to use the phone; and **Learn ahead**, which explains prevention, response, and safe practice. A scenario can be added to a future Drive without interrupting Required progress.

Home also links to the selected state's official licensing source. The agency name and external-link treatment establish authority; guidance content should retain its source and last-reviewed date.

## Onboarding

Use a three-step progressive setup. Ask only what is necessary to generate the first curriculum:

1. **Requirements:** state and the teen's current stage. These are required.
2. **Goal and pace:** primary goal and target test date. The date is optional and may be skipped.
3. **Practice vehicle:** year/make/model plus confirmed safety attributes. The entire step is optional.

Weekly practice availability can be suggested after the first curriculum is generated instead of adding another onboarding step.

The product may use year/make/model or VIN to prefill transmission, ABS, backup-camera, parking-brake, and driver-assistance details. Because features vary by trim and model year, parents must confirm safety-critical attributes before those attributes change coaching instructions.

Profile is the source of truth for state, stage, goal, target date, and vehicles. Today and Progress may display the target date and provide an Edit shortcut, but they should open the same Profile setting instead of maintaining separate values. If no date exists, Today shows a lightweight “Add a target date” prompt. If the state changes, preserve the training history and regenerate only the outstanding requirements.

## Curriculum model

The generated Curriculum is a transparent plan, not a hidden recommendation engine.

### Curriculum view

Parents can see:

- Every module and Drive in sequence
- Required, Foundation, and Optional labels
- Estimated time and suggested environment
- Prerequisites and why an item is included
- Completed, scheduled, carried over, and not started states
- Total and night-hour requirements for the selected state
- Progress at module and curriculum level

### Suggested modules

1. Pre-drive Safety and Vehicle Setup
2. Starting, Stopping, Steering, and Reference Points
3. Backing
4. Turns, Lane Position, and Visual Search
5. Intersections, Space Management, and Curves
6. Parking and Turnabouts
7. Multi-lane Roads and Lane Changes
8. City and Complex Traffic
9. Expressway Driving
10. Crash Avoidance and Night-driving Integration

Night driving is distributed across familiar skills instead of being saved for the final module.

## Editable Drive builder

The system creates a recommended Drive, but the parent owns the final plan.

### Default Drive recipe

- Safety routine
- Review from the previous Drive
- One or two new skills
- Independent assessment
- Debrief and log

### Parent controls

Before starting, the parent can:

- Add content from any unlocked Curriculum module or the Learn library
- Remove content from today's Drive
- Reorder activities
- Change the planned duration
- Change the environment or vehicle
- Mark an activity as “Review only” or “Assess today”
- Save the edited plan as a reusable template

During an active Drive, MVP does not expose a session editor. The parent can return Home without ending the Drive; Home then shows **Continue Drive** and preserves the current activity state. Real-time logging is exception-based: the parent taps **+ Review** when a skill was missed, required a reminder, or should be repeated. Tapping **Finish activity** explicitly saves all remaining unmarked checks as **No help needed**. Ending the Drive before finishing an activity leaves those checks **Not rated**. The End-of-Drive Summary shows every result and keeps every Watch for item editable.

### Guardrails

- Removing a Required item means **Move to later**, never delete.
- The UI shows the time impact of each edit.
- High-risk content displays prerequisite warnings.
- The system warns when the Drive contains too many new skills.
- Parent edits never erase state requirements or previous progress.

## Key workflow

```mermaid
flowchart TD
  A["State + learner stage + goal"] --> B["Generate full Curriculum"]
  B --> C["Curriculum overview"]
  C --> D["Suggested next Drive"]
  D --> E["Edit Drive contents"]
  E --> F["Confirm time, vehicle, environment, and conditions"]
  F --> G["Prep and coach"]
  G --> H["Assess and log"]
  H --> I["Update hours, mastery, and coverage"]
  I --> J["Carry over unfinished Required items"]
  J --> C
```

## Assessment model

Use three observable levels for each checklist item:

- **No help needed** — completed safely and smoothly without a parent prompt
- **Needed a reminder** — completed correctly after a short verbal prompt
- **Needs more practice** — incomplete, unsafe, or required adult intervention

Suggested rules:

- A Required skill is Mastered after two Independent assessments in appropriate conditions.
- With coaching returns as a light review within the next two Drives.
- Needs practice returns in the next Drive by default.
- Unfinished activities are carried forward without treating the Drive as a failure.

## Progress and readiness

Progress includes four separate views:

1. **Requirements** — total hours, night hours, state documents, and required modules
2. **Skill mastery** — Independent, With coaching, and Needs practice
3. **Environment coverage** — parking lot, neighborhood, light traffic, multi-lane, city, expressway, night, and adverse conditions
4. **Curriculum completion** — module progress and upcoming Required items

Hours completed and road-test readiness must remain separate. Meeting an hour requirement does not automatically mean the learner is ready.

The main Progress screen stays concise: Curriculum completion, required hours, night hours, and next focus. Per-check assessment counts belong in the End-of-Drive summary rather than the main Progress dashboard. Personalized environment coverage is available in deeper Curriculum or practice-history views; Guide contains the educational content for choosing an appropriate practice environment.

Guide content uses two independent dimensions. **Series/category** answers what the content is: Core driving, Road test prep, Parent coaching, Vehicle basics, or Weather & emergencies. **Importance** is card metadata: Required, Recommended, or Optional. Search is followed by series-based discovery and then a filterable two-column All topics grid. A topic can be saved or added to a Drive; Saved topics are available from Guide and as a shortcut in Profile.

## MVP screens

1. State and learner-stage onboarding
2. Vehicle setup
3. Today
4. Curriculum overview
5. Module detail
6. Editable Drive builder
7. Drive prep and coaching
8. End-of-Drive assessment and log
9. Learn library and Skill detail
10. Scenario Playbook
11. Progress and readiness
12. Profile

## Device frame

The mobile wireframe targets the iPhone 17 Pro logical viewport of approximately **402 × 874 CSS points**, derived from its 1206 × 2622 display at 3× Retina scale. Layouts remain responsive below 402 points and respect iOS top and bottom safe-area insets.

## Important product policy

The Georgia guide contains restrictive noncommercial-use and intellectual-property language. A commercial product should use an independently authored content system, with state sources cited and reviewed, rather than copying the guide's text at scale.
