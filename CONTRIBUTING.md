# Contributing to DTUP

Thanks for helping out. Issues and pull requests are welcome in English or Spanish.

## Propose something first

Before building a new tool, [open a proposal](https://github.com/Sailok25/dtup-utilities/issues/new?template=new-tool.yml) so nobody duplicates work. Small fixes can go straight to a pull request.

## Set up

You need [Node.js](https://nodejs.org) 22.12 or newer. Fork the repository, then:

```sh
git clone https://github.com/<your-user>/dtup-utilities.git
cd dtup-utilities
npm install
npm run dev
```

On Windows PowerShell, use `npm.cmd` if script execution is disabled.

## Project structure

| Folder | Contents |
| --- | --- |
| `src/tools` | Simple tools defined as data: fields plus a function |
| `src/pages` | Routes, including tools with their own interface |
| `src/components`, `src/layouts`, `src/views` | Reusable interface pieces |
| `src/data` | Categories, guides and site settings |
| `src/i18n` | Translations and localized URLs |

## Choose a category

| Question | Category |
| --- | --- |
| Does it create something new? | `generadores` |
| Does it turn a format, unit or representation into another? | `conversores` |
| Does the result depend on chance? | `aleatoriedad` |
| Does it work with colour, images or visual aspects? | `diseno` |
| Does it change, clean or analyse text? | `texto` |
| Does it work with dates, times or calendars? | `tiempo` |
| Does it solve a calculation or numeric problem? | `calculadoras` |
| Does it work with code, data structures or programming? | `desarrollo` |
| Does it edit image, audio or video files? | `multimedia` |
| Does it work specifically with PDF documents? | `pdf` |
| None of the above? | `utilidades` |

Then add its URL slug to the right subcategory in `src/data/categories.js`.

## Add a simple tool

Add one `T(...)` entry to a file in `src/tools`. Texts are written as `[Spanish, English]`. For example, in `src/tools/text.js`:

```js
T('mayusculas', 'uppercase', 'texto', 'Type',
  ['Mayúsculas', 'Uppercase'],
  ['Pasa un texto a mayúsculas.', 'Turn text into capital letters.'],
  ['El texto no sale de tu navegador.', 'Your text never leaves your browser.'],
  [text('hola mundo')],
  (v) => v.a.toUpperCase()),
```

The arguments are: Spanish URL, English URL, category, [Lucide icon](https://lucide.dev/icons/), name, description, note, fields and the function. Field values arrive as `v.a`, or by the id you give each field. Pages, routes, search and sitemap are generated for you.

## Guidelines

- Tools run in the browser, without a server or API keys.
- Provide Spanish and English texts.
- Check mobile and desktop widths, in light and dark themes.
- Run `npm run build` before opening the pull request.
- Use [Conventional Commits](https://www.conventionalcommits.org): `feat:`, `fix:`, `docs:`.
