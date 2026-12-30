# Kotha Sri Suhas · Portfolio

[Visit the site](https://ksrisuhas.github.io/) · [View résumé](https://ksrisuhas.github.io/Kotha_Sri_Suhas_Resume.pdf)

A responsive portfolio built with React, TypeScript and Vite. The project walkthroughs use local examples to illustrate backend trade-offs and link directly to each implementation. They make no requests to a live model or production data.

## Development

Use Node.js 22.19 or newer. Run `npm ci` and `npm run dev` for a local server. Run `npm run lint`, `npm run build` and `npm run preview` to check a release.

- `src/data/resume.ts` contains the project scenarios, experience and links.
- `src/components/` contains the page sections, expandable project walkthroughs and skippable startup sequence.
- `public/` contains optimized artwork, the social preview and the public résumé.

Pushing to main builds a clean copy, lints the source and deploys the static output to GitHub Pages.

## LeetCode updates

The [profile workflow](https://github.com/ksrisuhas/ksrisuhas/actions/workflows/leetcode.yml) checks LeetCode every five minutes. It publishes the number of distinct solved problems and each difficulty count to [leetcode.json](https://github.com/ksrisuhas/ksrisuhas/blob/main/leetcode.json) and the profile README only when the data changes. The workflow can also be run manually.

The portfolio fetches that file on load and every two minutes while visible. Both displays use the same validated state. Previously successful results are cached on the device, with `src/data/leetcode.json` available on a first visit if the feed is unreachable. The résumé PDF is a separate snapshot.

