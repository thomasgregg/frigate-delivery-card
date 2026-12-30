# Writing release notes

Create a Markdown file named after the Git tag. Use [the fullscreen release](v1.29.0.md) as a feature example and [the filter clarification](v1.27.1.md) for a small fix.

- Write one short, descriptive heading. GitHub displays the version in the tag, so omit it from the heading and visible text.
- Start with what changed on the dashboard. For a fix, explain the symptom and when someone would have seen it.
- Give exact setting names and defaults where they matter. Put migration steps first if an existing configuration needs attention.
- Keep small changes to a paragraph or two. Use short headings for longer notes.
- End with a **View changes** link comparing the previous tag with this one. Keep version numbers inside the link destination.
- Leave out emoji and requests for stars. The release workflow adds one linked star request automatically.

Preview the final title and body with `node scripts/release-notes.mjs <tag>`, replacing `<tag>` with the release tag.
