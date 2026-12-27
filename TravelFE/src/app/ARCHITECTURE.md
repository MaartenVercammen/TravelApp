# Frontend architecture

The application follows a hexagonal structure. Keep business rules independent
of Angular and external services, and make dependencies point toward the
domain:

```text
src/app/
  domain/                         Entities, value objects, and domain rules
  application/
    ports/
      inbound/                    Use-case ports exposed to callers
      outbound/                   Interfaces required by use cases
    use-cases/                    Application workflows
  adapters/
    inbound/pages/                Angular pages and components
    outbound/http/                HTTP clients and other external integrations
  shared/                         Reusable frontend utilities and UI pieces
```

Inbound adapters call application use cases through inbound ports. Use cases
depend on outbound ports, which outbound adapters implement. The domain should
not depend on Angular or adapter code. Keep the existing app bootstrap files at
the `src/app/` root.