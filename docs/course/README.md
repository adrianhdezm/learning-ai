# Extreme Weather AI Lab — interactive course

**Live course: <https://adrianhdezm.github.io/learning-ai/course/>**

An interactive, bilingual (English / Español) course that guides students step by step
through building an AI system that detects extreme weather events, based on this brief:

1. Build the historical base of **labelled extreme events** (without it the model learns
   normal weather and fails exactly in the extreme).
2. Define the **architecture and its reasons**: CNN / U-Net for maps, Random Forest or
   XGBoost for point prediction, trained with a **strict train / validation / test split**.
3. Deliver the exported model (**.onnx or .h5**) through **ModelManager** with its model
   card: version, data used, epochs and metrics, with extreme events reported separately
   and the count of detections, misses and false alarms.

## What students get

| Module | Basic → Intermediate → Advanced → Expert |
| --- | --- |
| Create the repository | `git init` → GitHub account (2FA, private email, sign-in) + `.gitignore` → rulesets, templates, CODEOWNERS → Git LFS, DVC, pre-commit |
| Git, branches & conventional commits | daily loop + commit types → feature branches + PRs → rebase, conflicts, breaking changes → Commitizen, SemVer tags, `git bisect` |
| Python projects with uv | `uv init/add/run` → Python pinning, dev deps, `uv sync` → CLI entry points, dependency groups → CUDA indexes, `--locked` CI, export |
| Understand your environment | terminal, paths, PATH → `.venv`, `.env` secrets → hardware sizing, seeds → CI, Docker, WSL2 |
| Understand the problem | the 99 % accuracy trap → labelling rules (percentiles, duration, catalogues) → task framing and leakage → non-stationarity, cost–loss, calibration |
| Project architecture | folder structure → YAML config + CLI → U-Net vs RF/XGBoost with reasons → registry layout, experiment tracking |
| Libraries to use | numpy/pandas/matplotlib → requests/xarray/scikit-learn → xgboost/torch → onnx/onnxruntime/dask/pydantic |
| Options to get data | Open-Meteo API → ERA5 via Copernicus CDS → event catalogues (EM-DAT, NOAA, IBTrACS, ESWD) → units, time zones, quality, data cards |
| Train with a strict split | temporal blocks → leak-free features + Random Forest → XGBoost + threshold on validation → U-Net with weighted loss and early stopping |
| Test the results | POD / FAR / CSI → pytest unit tests → final test report + bootstrap → event-based and spatial verification, ONNX regression tests |
| Deliver with ModelManager | model card fields → ONNX / .h5 export → `ModelManager` implementation + tests → SemVer, traceability, release, drift |

Features:

- **Defaults: Spanish and Windows.** A first visit opens in Spanish with PowerShell commands. Students switch to
  English, macOS (zsh) or Linux (bash) at the top, and their choice is saved. To change the defaults, edit
  `defaults()` in `app.js` and the initial texts in `index.html` (`<html lang>` and the `data-i` elements).
- **OS-aware commands**: every command changes with the chosen system.
- **Limited internet mode** (top bar, *Internet: Limitada / Limited*): an offline download kit with measured sizes,
  offline versions of the lessons that need a connection (wheelhouse, Git bundles, local hooks, resumable
  downloads), and tags on each step saying whether it needs internet. Content is in `offline.js`.
- **Project folder and name**: students type where they keep projects; all paths and the Python package name adapt.
- **Animated diagrams** for every module, plus two interactive ones (the class-imbalance trap and the
  detections / misses / false alarms threshold).
- **Quizzes** with explanations for each of the 44 lessons.
- **Progress saved in the browser** (`localStorage`), with a copy/paste progress code to move between computers.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure |
| `styles.css` | Styles (light and dark themes) |
| `content.js` | **All lesson content**, both languages. Edit here to change or add lessons. |
| `offline.js` | Limited-internet mode: the offline kit and the offline version of each lesson (keyed `<module>-<level>`). |
| `offline/requirements-offline.txt` | Libraries a teacher downloads into the wheelhouse. |
| `app.js` | Rendering, visuals, quizzes, progress |

No build step and no dependencies. The Python snippets in the lessons were run end to end
(labels, split, features, Random Forest, XGBoost, ONNX export with onnxruntime checks,
ModelManager and the pytest tests) with Python 3.12, pandas 3, scikit-learn 1.10, xgboost 3.4
and onnxruntime 1.32.

## Run it locally

```powershell
py -m http.server 8000 --directory docs        # Windows
```

```bash
python3 -m http.server 8000 --directory docs   # macOS / Linux
```

Then open <http://localhost:8000/course/>. Opening `index.html` directly from disk also works.

## Published page

GitHub Pages serves the `docs/` folder of `main`:

- Course: <https://adrianhdezm.github.io/learning-ai/course/>
- Site root <https://adrianhdezm.github.io/learning-ai/> redirects to the course (`docs/index.html`).
- Direct link to a lesson: `#<module>-<level>`, for example
  <https://adrianhdezm.github.io/learning-ai/course/#logic-basic>.

Every merge into `main` republishes the page within a few minutes. Check a change locally before merging:
students' saved progress depends on the module ids staying the same.

## Editing content

Each lesson in `content.js` has `goal`, `learn`, `steps`, `tip` and `quiz`. Texts use
`T("english", "español")`. A step's `code` can be one string or an object per OS
(`{win, mac, linux}` or `{win, unix}`). These tokens are replaced for each student:
`{{PATH}}` (project folder), `{{PROJ}}` (project name), `{{PKG}}` (Python package name), `{{BASE}}`.

**After editing any `.css` or `.js` file, change the `?v=` value on its link in `index.html`** (for example
`app.js?v=20261219c` → `app.js?v=20261220a`). GitHub Pages lets browsers cache these files for 10 minutes;
without a new version a phone can load the new page with an old script and show broken or missing texts.

Progress is stored under the key `ewai-course-v1` and lessons are identified as
`<module id>-<level>`. Keep module ids stable so saved progress keeps working.
