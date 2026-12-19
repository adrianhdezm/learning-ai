# learning-ai

Learning materials for AI projects. The first one is **Extreme Weather AI Lab**, an interactive course
in English and Spanish.

**▶ Open the course: <https://adrianhdezm.github.io/learning-ai/course/>**

It runs in the browser. Students need no account and no installation to read it, and their progress is saved in
their own browser. It opens **in Spanish with Windows (PowerShell) commands** by default; English, macOS and Linux
are one click away.

## Extreme Weather AI Lab

Students build, step by step, a Python project that **detects extreme weather events** (heavy rain,
heatwaves, strong gusts) from historical data, and deliver a tested model with its model card.

### The project brief: the AI's role

| # | Deliverable | Taught in modules |
| --- | --- | --- |
| 1 | Build the **historical base of labelled extreme events**. Without it, the model learns normal weather and fails exactly in the extreme. | Understand the problem · Options to get data |
| 2 | Define the **architecture and why**: CNN / U-Net for maps, Random Forest or XGBoost for point prediction. Train with a **strict split** between training, validation and test. | Project architecture · Train with a strict split |
| 3 | Deliver the exported model (**.onnx or .h5**) through **ModelManager** with its card: version, data used, epochs and metrics, with extreme events reported separately and the count of **detections, misses and false alarms**. | Test the results · Deliver with ModelManager |

### What students produce

By the end they have a repository named `extreme-weather-ai` (or their chosen name) with this structure:

```text
extreme-weather-ai/
├── pyproject.toml · uv.lock · .python-version   # managed with uv
├── configs/default.yaml        # location, years, label rule, split, model params
├── data/raw/ · data/processed/ # not in Git; rebuilt by the download script
├── models/rain-xgb/1.0.0/      # model.onnx + card.json, written by ModelManager
├── src/extreme_weather_ai/
│   ├── cli.py                  # ewai download | label | train | evaluate | export
│   ├── data/                   # download.py (Open-Meteo, ERA5), labels.py, split.py
│   ├── features.py             # lagged, leak-free features
│   ├── models/                 # tabular.py (RF / XGBoost), unet.py (PyTorch)
│   ├── evaluation/             # metrics.py (POD, FAR, CSI), report.py
│   └── registry/model_manager.py
└── tests/                      # pytest: metrics, split, labels, ModelManager, ONNX export
```

### Course map: 11 modules × 4 levels

Each module has a **Basic**, **Intermediate**, **Advanced** and **Expert** lesson (44 in total).

| Module | Basic | Intermediate | Advanced | Expert |
| --- | --- | --- | --- | --- |
| Create the repository | `git init`, first commit | GitHub account, 2FA, private email, sign-in (CLI / browser / SSH), `.gitignore` | rulesets, PR template, CODEOWNERS | Git LFS, DVC, pre-commit |
| Git, branches & conventional commits | `feat:`, `fix:`, `docs:` … | feature branches, pull requests | rebase, conflicts, breaking changes | Commitizen, SemVer tags, `git bisect` |
| Python projects with uv | `uv init`, `uv add`, `uv run` | Python pinning, dev group, `uv sync` | CLI entry point, dependency groups | CUDA wheels, `--locked` CI, `uv export` |
| Understand your environment | terminal, paths, PATH | `.venv`, `.env` secrets | CPU/GPU/RAM sizing, seeds | GitHub Actions, Docker, WSL2 |
| Understand the problem | the 99 % accuracy trap | percentile and duration labels | task framing, data leakage | climate trend, cost–loss, calibration |
| Project architecture | folder structure | YAML config + CLI | U-Net vs RF/XGBoost, with reasons | model registry, MLflow |
| Libraries to use | numpy, pandas, matplotlib | requests, xarray, scikit-learn | xgboost, torch | onnx, onnxruntime, dask, pydantic |
| Options to get data | Open-Meteo Historical API | ERA5 via Copernicus CDS | event catalogues (EM-DAT, NOAA, IBTrACS, ESWD) | units, time zones, quality, data card |
| Train with a strict split | time blocks 1991–2014 / 2015–2019 / 2020–2024 | features + Random Forest | XGBoost, threshold chosen on validation | U-Net, weighted loss, early stopping |
| Test the results | POD, FAR, CSI | pytest unit tests | final test report, bootstrap CI | event-based and spatial scores, ONNX regression test |
| Deliver with ModelManager | model card fields | export to ONNX / .h5 | `ModelManager` with checksums | SemVer, traceability, release, drift |

Every lesson has a goal, an explanation, numbered steps with code to copy, a tip and a quiz.

### How students use it

1. Open <https://adrianhdezm.github.io/learning-ai/course/>. It starts in **Spanish (ES)**; **EN** is at the top right.
2. The first thing on the page is the **Tu configuración / Your setup** panel, open on the first visit:
   - Answer **¿Cómo es tu conexión a internet?**: *Buena* (install from the internet) or *Limitada* (download once
     and use a USB kit).
   - Choose **Windows** (the default, PowerShell), **macOS** (zsh) or **Linux** (bash).
   - Type the folder where projects are kept (for example `C:\dev` or `~/projects`) and the project name.
     Every path, command and Python package name updates to match.
   - **Guardar y empezar / Save and start** folds the panel into a one-line summary and opens the first lesson.
     Later the button just saves.
3. Below it, the **Continue** card always shows the next lesson (module, level, overall progress) and opens it
   with one tap.
4. **Tu ruta / Your route** groups the 11 modules into four stages that follow the project brief:
   - *Set up your tools*: repository, Git, uv, environment, libraries
   - *Labelled historical base*: understand the problem, get data
   - *Architecture and training*: architecture, train
   - *Tests and delivery*: test, deliver

   Each stage states its deliverable, and each module shows its four levels as progress pips.
   Previous / Next follow this order.
5. Inside a lesson, desktop shows the route as a side menu. On phones, a bar under the header shows
   "Módulo n de 11 · level" and a **Módulos** button that opens the route, and a bottom bar holds
   Previous / Mark as completed / Next.
6. To continue on another computer, use **Copy progress code** at the bottom of the page and
   **Load code** on the other computer.

### Limited internet mode

For classes where students have little or no internet and install everything from downloaded files,
switch **Internet: Limitada / Limited** in the top bar. The page then:

- Shows **Your offline kit**: what to download once on a connected computer and carry on a USB drive, with sizes
  for the chosen system, the exact download commands, the list of libraries and the USB folder layout. Students
  tick each item as it's ready.
- Adds a **Limited internet** box to the 18 lessons that normally need a connection. It covers installing Git,
  uv and Python from files, using a **wheelhouse** (a folder of package files) with uv offline, sharing
  repositories as **Git bundles** on a USB drive, local pre-commit hooks, downloads that resume, and delivering
  the model on a USB drive.
- Tags the remaining steps: **needs internet**, **from your wheelhouse: package list**, or
  **works without internet**.
- Asks for the wheelhouse folder (default `C:\wheelhouse`, or `~/wheelhouse` on macOS/Linux). Every command uses
  that path.
- On Windows and Linux, installs `xgboost-cpu` instead of `xgboost`: same `import xgboost`, without
  about 45 MB (Windows) to 235 MB (Linux) of GPU code.

Measured offline kit for Python 3.12 (December 2026):

| System | Wheelhouse (86 packages) | Whole required kit |
| --- | --- | --- |
| Windows | 186 MB | about 294 MB |
| macOS (Apple silicon) | 177 MB | about 240 MB + Xcode command line tools |
| Linux x86-64 | 225 MB | about 280 MB |

The teacher's package list is in [docs/course/offline/requirements-offline.txt](docs/course/offline/requirements-offline.txt).
The offline workflow was tested end to end in a clean project:
- uv from its downloaded file and Python from a local copy of uv's Python download
- `uv add` of every course library with uv's network switched off
- `uv sync --locked`
- re-locking against PyPI once back online
- pre-commit with local hooks


On phones the course adapts:
- diagrams switch to tall layouts with readable text, and the module bar keeps the current module in view
- code blocks wrap with indented continuation lines (**Ajustar / Wrap** toggles it)
- *Previous*, *Mark as completed* and *Next* stay in a bar at the bottom of the screen
- every button is at least 44 px tall

It was checked at 360 and 390 px wide in both connection modes.

A lesson can be linked directly with `#<module>-<level>`, for example
<https://adrianhdezm.github.io/learning-ai/course/#train-advanced>. Module ids: `repo`, `git`, `uv`,
`env`, `logic`, `arch`, `libs`, `data`, `train`, `test`, `deliver`.

### Tested versions

The Python code in the lessons was run end to end with Python 3.12, uv 0.11, pandas 3.1,
scikit-learn 1.10, xgboost 3.4, onnx 1.24 and onnxruntime 1.32. That covers labelling, the time split,
features, Random Forest, XGBoost, ONNX export checked against onnxruntime, ModelManager and the pytest
tests. The PyTorch U-Net and the live Open-Meteo / Copernicus downloads were not run.

## Repository layout

```text
docs/
├── index.html          # redirects the site root to course/
├── .nojekyll           # GitHub Pages serves files as they are
└── course/
    ├── index.html      # page structure
    ├── styles.css      # light and dark themes
    ├── content.js      # all lesson text, English and Spanish
    ├── offline.js      # limited-internet mode: offline kit and offline lesson steps
    ├── offline/requirements-offline.txt   # libraries for the offline wheelhouse
    ├── app.js          # rendering, visuals, quizzes, saved progress, defaults (ES + Windows)
    └── README.md       # how to edit the course
```

Plain HTML, CSS and JavaScript: no build step, no dependencies.

## Run locally

Windows (PowerShell):

```powershell
py -m http.server 8000 --directory docs
```

macOS / Linux:

```bash
python3 -m http.server 8000 --directory docs
```

Then open <http://localhost:8000/course/>.

## Publishing

GitHub Pages serves the `docs/` folder of `main` (Settings → Pages → Deploy from a branch → `main` → `/docs`).
Every merge into `main` updates <https://adrianhdezm.github.io/learning-ai/course/> within a few minutes.

## Contributing

- One branch per change, named like `feat/new-lesson` or `fix/typo-es`.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/), for example
  `feat(course): add expert lesson on radar data` or `fix(content): correct ERA5 units in Spanish`.
- To change lessons, edit `docs/course/content.js`; see [docs/course/README.md](docs/course/README.md).
