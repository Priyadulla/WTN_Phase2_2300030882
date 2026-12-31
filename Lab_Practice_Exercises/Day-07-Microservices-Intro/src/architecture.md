```mermaid
flowchart TD
  UI-->App[Monolith]
  App-->Student & Course & Marks & Department
  Marks-->Student & Course
  Student-->Department
  App-->DB[(One database)]
```
Monolith: one deployable and database. Microservices: independently deployed services, each owning its data.
