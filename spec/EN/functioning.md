🌐 **Language:** **English** · [Français](../FR/fonctionnement.md) · [Español](../ES/funcionamiento.md) · [Deutsch](../DE/funktionsweise.md)

---

# How It Works

The simulation is made of **facts**, whose values can depend on one another through **influences**:

- a **fact** is a thing in the world: a person, an organization, an event, an action…
- an **influence** indicates that a value depends on another value, of the same fact or of another fact.

The simulation is therefore represented as a graph: facts are the vertices, the influences between their values are the edges.

Four mechanisms make the whole thing work:

1. [The Genie](#the-genie) creates and estimates elements.
2. [The time machine](#the-time-machine) changes the simulated era.
3. [Facts](#facts) have predefined types, which inherit from one another.
4. [Influences](#influences) propagate changes from one value to another.

Finally, [everything can be challenged](#the-proof-system) through proofs.

---

## The Genie

The Genie is the simulation's AI. The user talks to it in natural language, for example "create this organization" or "add this proof".

It is used to build the world without the user having to fill everything in by hand:

- it creates facts (people, organizations, events, actions…);
- for a real person or organization, it tries to find reliable information;
- it estimates starting values: dates, quantities, probabilities;
- it declares the influences between values;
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

## Influences

An influence indicates that a value depends on another one, whether it belongs to the same fact or to another. For example, "the higher the unemployment, the lower a group's satisfaction": the group's satisfaction takes unemployment as an influence.

The values connected in this way form a graph: modifying a value modifies those that depend on it, and so on, step by step. Two values can also [influence each other](./operation.md#influence-loops).

Influences are declared in the [proofs](#the-proof-system) of a value, and can therefore be challenged by other proofs. To find out how to declare them, [click here](#declaring-influences); to find out how they act on a value, [click here](./operation.md#influence).

---

## Proof System and Value

### Value

In this simulation, every value has value parameters, which are: uncertainty and veracity.

In addition, every value has an impact, made up of two values (the average impact and the number of people impacted). This describes how strongly this value affects other values. If you want to know more about impact, [click here](#impact-and-global-score).

Numeric values and functions have two types of uncertainty: low uncertainty and high uncertainty.

Values that are part of an array have two additional value parameters: originality and relevance.

Here is in detail what these different value parameters are for:

- **veracity**: how truthful the Genie judges this value to be;
- **uncertainty**: describes how uncertain people are about this value;
- **relevance**: how relevant this value is to the fact. A proof can be truthful but irrelevant;
- **originality**: how original the proof is and how much new it brings. This avoids duplicates and spam.

There are different types of value: text values and numeric values (number, function, boolean).

Value parameters are always functions taking $t$ (time) as a parameter.

Most numeric values are functions that take at least $t$ as a parameter, which is the time in the simulation. In addition, they can take other parameters, related or not to other values of the simulation, [as explained below](#proof-influence-system).

Since it is difficult to create by hand a function that matches the real evolution of a value, the user can have it created by placing several points (called **interpolation points**). An **interpolation function** then connects these points [as detailed here](./operation.md#interpolation-and-interpolation-points). For the part of the curve before the first point and after the last one, **extrapolation functions** are used to extend the curve.

For values that take, in addition to $t$, parameters related to other values, the simple points can be replaced by **functions** (function-valued interpolation points) describing the influence of each element at a given moment $t$. As with simple points, an interpolation function then draws a curve which, at each of these moments, is equal to the corresponding function. [This is described in more detail here](./operation.md#function-valued-interpolation-point).

### The proof system

Nothing is considered to be truth: **every element can be challenged**, whether it is a fact, an influence or a specific value.

Every value is born with an **original proof**: the first proposal, with its sources, its scores and its influences, if any.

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
- the challenged proof is copied among its sub-proofs so that it is also counted in the result. This copy cannot be modified.

### Proof influence system

#### Role of influences

The role of influences in a proof is to allow its value to be influenced by other values of the simulation. These influences can come from values belonging to the same fact or from values of other facts.

To make the various influence functions more readable, variables not linked to the simulation and unknowns can also be added, [as described below](#declaring-influences).

A proof is however not required to have many influences: it can take only $t$ as a parameter and have no influence at all.

When a proof has influences, its value evolves automatically according to their changes.

Values that depend on influences in addition to time often have a lower veracity, because it is difficult to determine the real influences of a value. But this makes it possible to explain to the Genie why we think what we think.

#### Declaring influences

Each proof can declare the elements that influence its value. It can use three types of elements:

- **Linked values**: values belonging to the value's fact or to other elements of the simulation. When they change, the value changes too.

- **Independent variables**: variables declared inside the value, which do not correspond to any existing value of the simulation. An independent variable serves to make influence functions more readable. It has its own value, which takes only $t$ as a parameter, as well as its own veracity, its own uncertainty (high and low), its own relevance and its own originality, which are also functions defined with $t$ only. As for other values, the user sets the value and the uncertainty, and the Genie assigns the veracity, originality and relevance. It does not have its own proof system: it is directly embedded in the value. It can be modified through the value's proof system.

- **Unknowns**: variables whose nature or origin is not known, but which are known to influence the final result. They work like independent variables. Unknowns make it possible to take into account unidentified factors or phenomena that the model cannot yet explain.

The functions that combine the influences are not a separate expression: they are the [function-valued interpolation points](./operation.md#function-valued-interpolation-point) of the value. At the date of each point, a function of the influences, for example $f_{2030}(a, b, c)$, gives the value. It is shown under that point, in the curve of the value.

An **Influence** button shows the list of the value's influences, sorted by these three types. When the value is an evolution, this button is in its function, above the curve, for the value as well as for the **desired value** of a proof. Otherwise, it is in the value parameters. Each influence shows its [Shapley value and its percentage of influence](./operation.md#how-influences-act-on-value-parameters) at the date of the time machine, with a function that shows how each of the two evolves over time. A linked value also shows its own value, its high and low uncertainty, its veracity, its relevance and its originality. A value without influences does not have this button.

> [!IMPORTANT]
> If a value takes influences, it cannot have a constant term. If it nevertheless wants one or more constant terms, it must use an unknown or an independent variable.

In a same value, a symbol always stands for the same thing: two proofs of a value cannot give the same name to two different influences (two different variables, or a variable and a linked value), and an influence that several proofs share (the same linked value, or the same variable) has the same symbol in all of them. A proof that breaks this rule is refused, and the Genie is given the symbols already used so that it reuses them.

The influences of a value are those of all its proofs put together. Its function-valued interpolation points are the weighted average of the functions of its proofs, at the date of the time machine: at the date of each point, each proof weighs as much as its vote in the value, and a proof that has no function at this date does not take part in the average. A variable shared by several proofs takes, in the same way, the weighted average of their parts. The function of a point is hidden by default: a button shows or hides it. When it comes from several proofs, it is shown as the weighted average with its division, $\dfrac{\sum_i w_i\,g_i}{\sum_i w_i}$, where $g_i$ is the function of proof $i$ and $w_i$ its weight in the vote.

To find out what impact influences have on values, [go here](./operation.md#influence).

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
