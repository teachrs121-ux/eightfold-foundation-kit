# LATIYAL

Minimal foundation for the LATIYAL wooden furniture and handicrafts website.

## Stack

- TanStack Start with file-based routing
- React and TypeScript
- Tailwind CSS v4

## Development

```sh
bun install
bun run dev
```

Create a production build with `bun run build` and run the test suite with `bun test`.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/collections` | Collections |
| `/products` | Products |
| `/infrastructure` | Infrastructure |
| `/global-presence` | Global Presence |
| `/our-process` | Our Process |
| `/about-us` | About Us |
| `/contact-us` | Contact Us |

Each page is a route module in `src/routes/`. Shared navigation and footer live under `src/components/`, and brand tokens are defined in `src/styles.css`.