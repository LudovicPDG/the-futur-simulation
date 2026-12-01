🌐 **Language:** **English** · [Français](../FR/fonctionnement.md) · [Español](../ES/funcionamiento.md) · [Deutsch](../DE/funktionsweise.md)

---

# How It Works

The simulation is made of **facts** and **links**:

- a **fact** is a thing in the world: a person, an organization, an event, an action…
- a **link** connects facts to each other and describes how one influences the other.

The simulation is therefore represented as a graph: facts are the vertices, links are the edges between them.

Four mechanisms make the whole thing work:

1. [The Genie](#the-genie) creates and estimates elements.
2. [The time machine](#the-time-machine) changes the simulated era.
3. [Facts](#facts) have predefined types, which inherit from one another.
4. [Links](#links) propagate influence from one fact to another.

Finally, [everything can be challenged](#the-proof-system) through proofs.

---

## The Genie

The Genie is the simulation's AI. The user talks to it in natural language, for example "create this organization" or "add this proof".

It is used to build the world without the user having to fill everything in by hand:

- it creates facts (people, organizations, events, actions…);
- for a real person or organization, it tries to find reliable information;
- it estimates starting values: dates, quantities, probabilities;
- it creates the links between facts;
- it evaluates proofs: their credibility and their impact.

AI is expensive: the Genie only steps in when an element is created or modified. After that, the simulation computes the consequences on its own.

---

## The Time Machine

In this simulation, you can change the era being modeled using an element called the time machine. To do so, simply drag the time machine's scrollbar, on the right of the screen, or manually change the date above this element. Doing so changes certain variables of the simulation, because most numerical values in it are functions that take a variable t as their argument, describing how the element evolves over time. The time machine therefore changes the argument t of the various functions.

---

## Facts

Facts are the basic building block of the simulation: a generic type that can represent any kind of thing.
Some types of facts already exist in the simulation. Each has its own fields, and some types **inherit** from another: they take over everything their parent contains, then add their own particularities.

```
Fact
├─ Action
├─ Material resource
├─ Character
│  ├─ Person
│  └─ Organization
│     └─ Interest group
└─ Event
   ├─ Evolution
   └─ Ranking
```

### Fact

This is the basis of everything. All other types inherit from it. A fact has:

- a **name** and a **description**;
- a **type**;
- additional **free-form information**;
- an **existence**: the probability, at each date, that the fact really exists. It is close to 0 before its start, high during, and falls back to 0 after its end. An invented or fictional fact stays at a very low value;
- an **originality**: is it a copy of something that already exists? This prevents repeating the same thing to gain more weight;
- an **impact**: the average effect of the fact on each character it affects;
- a **number of people impacted**.

A fact with no other type is therefore the most general statement, for example "there are 8 billion humans".

### Character

A character is a fact that can act. It inherits from Fact and adds:

- **money** owned or controlled;
- **powers**: what it is able to do;
- **wills**: what it wants to do or obtain;
- a **satisfaction**: the share of its wills that are fulfilled.

A character can be of three kinds:

- **Person**: an individual. Their existence runs from birth to death.
- **Organization**: company, association, state, party… It replaces satisfaction with the **average satisfaction of its members**, and adds the **number of people** that make it up. Its existence runs from its founding to its dissolution.
- **Interest group**: an organization whose members share a common will (environmentalists, conservatives…). It inherits everything an organization has. It makes it possible to link an event or an action to a whole group rather than to millions of people one by one, or to several groups.

### Event

An event is a fact that can happen. It inherits from Fact, and its existence becomes the probability that it takes place. There are two variants:

- **Evolution**: a curve that describes a quantity over time (CO₂ emissions, oil price…), with a unit and a margin of uncertainty.
- **Ranking**: a list of items with a value (election result, championship…).

### Action

An action is a fact carried out by one or more characters. It inherits from Fact and describes what is needed to act:

- the **material resources** used, and those that are required;
- the **money** used, and the money required;
- the **humans** mobilized, and those required.

### Material resource

An object, a material or a machine. It inherits from Fact and adds its **number of units**, its **financial value** and what it makes possible.

---

## Links

A link connects two facts, of any type, and describes how a characteristic of one influences a characteristic of the other. For example, "the higher the unemployment, the lower a group's satisfaction".

Linked facts form a graph: modifying one fact modifies those linked to it, and so on, step by step.

A link also has an existence, an originality and an impact, like a fact. It is made of **elements**, each describing how a characteristic of a fact A influences a characteristic of a fact B. An element can act in one direction, the other, or both. Like the values of a fact, all the elements of a link can be challenged with proofs.

Each element of a link has a **veracity**, an **uncertainty** (high and low) and an **originality**, like most values of a fact. It also has a value of its own, the **strength**, which describes the intensity of the influence exerted by the link.

To find out how a link modifies a fact, [click here](./operation.md#link).

---

## Proof System and Value

### Value

In this simulation, every value has value parameters, which are: uncertainty and veracity.

In addition, every value has an impact, made up of two values (the average impact and the number of people impacted). This describes how strongly this value affects other values. If you want to know more about impact, [click here](#impact-and-global-score).

Numeric values and functions have two types of veracity: veracity below and veracity above.

Values that are part of an array have two additional value parameters: originality and relevance.

Here is in detail what these different value parameters are for:

- **veracity**: how truthful the Genie judges this value to be;
- **uncertainty**: describes how uncertain people are about this value;
- **relevance**: how relevant this value is to the fact. A proof can be truthful but irrelevant;
- **originality**: how original the proof is and how much new it brings. This avoids duplicates and spam.

### The proof system

Nothing is considered to be truth: **every element can be challenged**, whether it is a fact, a link or a specific value.

To do so, a **proof** is added: an argument that proposes another value. A proof contains:

- what it challenges and the value it proposes;
- **sources**;
- how to **verify** it and how to **refute** it;
- its own scores: veracity, uncertainty, relevance and originality.

For values on which no mathematical operation can be performed, such as text values or arrays, the value of the proof with the best score, computed from its veracity and relevance, is retained. [This operation is detailed here](./operation.md#text-and-array).

For numeric values and functions, a weighted average of all the proposed values is simply taken. The weight of each proof is computed from its veracity, originality and relevance. A proof for which one of these scores is too low is ignored, to prevent someone from drowning a fact under many small worthless proofs, or from distorting it with outlier data. [This operation is detailed here](./operation.md#numeric-value-and-function).

For booleans, no average is taken: each proof votes "true" or "false" with its weight (computed as above), and the side with the greater total weight wins. [This operation is detailed here](./operation.md#boolean).

### Sub-proofs

A proof can itself be challenged by a **sub-proof**. A sub-proof works like a proof, with two differences:

- it can only modify the own values of the challenged proof (its name, description, sources, scores, etc.), but not the value it proposes;
- the original proof is copied among its sub-proofs so that it is also counted in the result. This copy cannot be modified.

## Impact and Global Score

---

← [Previous: Presentation](./presentation.md) · [Next: Proof system](./operation.md) →

| 📖 **Contents** |
| :--- |
| [Presentation](./presentation.md) |
| ▶ **How it works** |
| [Proof system](./operation.md) |
| [Programming](./programing.md) |
| [Structure](./structure.md) |
