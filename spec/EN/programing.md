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
