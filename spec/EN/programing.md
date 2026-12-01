🌐 **Language:** **English** · [Français](../FR/programmation.md) · [Español](../ES/programacion.md) · [Deutsch](../DE/programmierung.md)

---

This project follows a method called "spec driven development", applied very strictly: almost the entire software must be described in the spec.

This has two advantages:

- the project remains understandable to people with no technical skills in software development;
- the project can be modified with the help of an AI, simply by modifying the spec.

How it works:

1. The user modifies the spec.
2. The user asks their AI to apply these modifications.
3. The AI reads what the user changed in the spec, then makes the corresponding changes in the code.

If the spec is translated into several languages, the user only needs to modify the spec in the language of their choice: the AI then carries these modifications over, translated, into all the other languages.

If the user asks their AI to modify the project directly, without going through the spec, the AI must, in addition to modifying the project, update the spec in all languages so that it remains faithful to the state of the project.

For this to work, the user must use a versioning system such as Git. For example, with Git, they make a `commit` and a `push` each time they are satisfied with the AI's work. This lets both the user and the AI easily compare what has changed and roll back if needed.

---

← [Previous: Proof system](./operation.md) · [Next: Structure](./structure.md) →

| 📖 **Contents** |
| :--- |
| [Presentation](./presentation.md) |
| [How it works](./functioning.md) |
| [Proof system](./operation.md) |
| ▶ **Programming** |
| [Structure](./structure.md) |
