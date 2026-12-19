/* Course content — Extreme Weather AI Lab
   Every text is T(english, spanish). Code blocks may be a string or an object per OS:
   {win, unix} or {win, mac, linux}. Tokens replaced at render time:
   {{PATH}} project folder (quoted when needed), {{PROJ}} project name, {{PKG}} python package, {{BASE}} base folder.
   k: "sh" = terminal commands (label follows the chosen OS), or a file name to show it as a file. */
const T = (en, es) => ({ en, es });

window.COURSE = {
  brief: [
    {
      icon: "db",
      text: T(
        "Build the historical base of labelled extreme events. Without it, the model learns normal weather and fails exactly when it matters: in the extreme.",
        "Armar la base histórica de eventos extremos etiquetados. Sin esa base, el modelo aprende el tiempo normal y falla justo en el extremo."
      ),
      mods: ["logic", "data"]
    },
    {
      icon: "net",
      text: T(
        "Define the architecture and explain why: a convolutional network / U-Net for maps, Random Forest or XGBoost for point prediction. Train with a strict split between training, validation and test.",
        "Definir la arquitectura con su porqué: red convolucional / U-Net para mapas, Random Forest o XGBoost para predicción puntual. Entrenar con separación rígida entre entrenamiento, validación y prueba."
      ),
      mods: ["arch", "train"]
    },
    {
      icon: "box",
      text: T(
        "Deliver the exported model (.onnx or .h5) through ModelManager with its model card: version, data used, epochs and metrics, with extreme events reported separately and the count of detections, misses and false alarms.",
        "Entregar el modelo exportado (.onnx o .h5) mediante ModelManager, con su ficha: versión, datos usados, épocas y métricas, incluidos los eventos extremos por separado y el conteo de detecciones, escapes y falsas alarmas."
      ),
      mods: ["test", "deliver"]
    }
  ],

  modules: [
    /* ───────────────────────── 1. REPOSITORY ───────────────────────── */
    {
      id: "repo", icon: "folder", viz: "repo",
      title: T("Create the repository", "Crea el repositorio"),
      sub: T("A folder with memory: every change saved, explained and recoverable.", "Una carpeta con memoria: cada cambio guardado, explicado y recuperable."),
      levels: {
        basic: {
          goal: T("Create the project folder and turn it into a Git repository with a first commit.", "Crear la carpeta del proyecto y convertirla en un repositorio Git con un primer commit."),
          learn: T(
            "A repository is a normal folder plus a hidden .git folder where Git stores every snapshot (commit) of your files. With it you can see who changed what, when and why, and go back if something breaks. You will use the folder and operating system you chose at the top: every command below is already adapted.",
            "Un repositorio es una carpeta normal más una carpeta oculta .git donde Git guarda cada foto (commit) de tus archivos. Así puedes ver quién cambió qué, cuándo y por qué, y volver atrás si algo se rompe. Usarás la carpeta y el sistema operativo que elegiste arriba: cada comando ya está adaptado."
          ),
          steps: [
            { t: T("Install Git and check the version.", "Instala Git y comprueba la versión."),
              k: "sh", code: { win: "winget install --id Git.Git -e --source winget\n# close and reopen PowerShell, then:\ngit --version", mac: "xcode-select --install   # or: brew install git\ngit --version", linux: "sudo apt update && sudo apt install -y git   # Fedora: sudo dnf install git\ngit --version" } },
            { t: T("Tell Git who you are (only once per computer). This email appears in every commit; when you create your GitHub account (Intermediate level) you will switch it to a private address.", "Dile a Git quién eres (solo una vez por computadora). Este email aparece en cada commit; al crear tu cuenta de GitHub (nivel Intermedio) lo cambiarás por una dirección privada."),
              k: "sh", code: 'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"\ngit config --global init.defaultBranch main' },
            { t: T("Create the folder, enter it and start the repository.", "Crea la carpeta, entra en ella e inicia el repositorio."),
              k: "sh", code: { win: "New-Item -ItemType Directory -Force {{PATH}}\nSet-Location {{PATH}}\ngit init", unix: "mkdir -p {{PATH}}\ncd {{PATH}}\ngit init" } },
            { t: T("Write a README and save your first snapshot.", "Escribe un README y guarda tu primera foto."),
              k: "sh", code: { win: 'Set-Content README.md "# Extreme Weather AI"\ngit add README.md\ngit commit -m "docs: add project README"\ngit log --oneline', unix: 'echo "# Extreme Weather AI" > README.md\ngit add README.md\ngit commit -m "docs: add project README"\ngit log --oneline' } }
          ],
          tip: T("Avoid spaces and accents in folder names: many scientific tools still break with paths like “Mis Proyectos/Año 1”.", "Evita espacios y acentos en los nombres de carpeta: muchas herramientas científicas aún fallan con rutas como “Mis Proyectos/Año 1”."),
          quiz: { q: T("What does git init do?", "¿Qué hace git init?"),
            a: [T("Creates the hidden .git folder that will store the history", "Crea la carpeta oculta .git que guardará el historial"), T("Uploads the folder to GitHub", "Sube la carpeta a GitHub"), T("Installs Python and the libraries", "Instala Python y las librerías")], ok: 0,
            why: T("git init only works locally. Uploading is a separate step (push).", "git init solo trabaja en local. Subir es otro paso (push).") }
        },
        intermediate: {
          goal: T("Create your GitHub account, connect your computer to it securely, and publish the repository without data or secrets.", "Crear tu cuenta de GitHub, conectar tu computadora de forma segura y publicar el repositorio sin datos ni secretos."),
          learn: T(
            "Your local repository can have a remote copy, conventionally called origin. GitHub hosts it so your team and teacher can review it; you need a free account, protected with two-factor authentication. GitHub no longer accepts your password for git push, so your computer signs in another way: through the browser, with the GitHub CLI, or with an SSH key. A .gitignore file lists what Git must never track: virtual environments, caches, secrets (.env) and heavy data or model files, which belong in other storage.",
            "Tu repositorio local puede tener una copia remota, por convención llamada origin. GitHub la aloja para que tu equipo y tu docente la revisen; necesitas una cuenta gratuita, protegida con autenticación en dos pasos. GitHub ya no acepta tu contraseña para git push, así que tu computadora inicia sesión de otra forma: por el navegador, con la CLI de GitHub o con una clave SSH. El archivo .gitignore lista lo que Git nunca debe seguir: entornos virtuales, cachés, secretos (.env) y datos o modelos pesados, que van en otro almacenamiento."
          ),
          steps: [
            { t: T("Create a free account at github.com/signup and verify your email. Choose a username you would be happy to show a teacher or an employer (you must be at least 13). As a student you can also request the free GitHub Student Developer Pack at education.github.com/pack.",
                   "Crea una cuenta gratuita en github.com/signup y verifica tu email. Elige un nombre de usuario que no te importe mostrar a un docente o a una empresa (debes tener al menos 13 años). Como estudiante también puedes pedir el GitHub Student Developer Pack gratuito en education.github.com/pack.") },
            { t: T("Turn on two-factor authentication: Settings → Password and authentication → Enable two-factor authentication, with an authenticator app on your phone. Save the recovery codes somewhere safe, outside your computer. GitHub requires it for accounts that contribute code.",
                   "Activa la autenticación en dos pasos: Settings → Password and authentication → Enable two-factor authentication, con una app autenticadora en tu teléfono. Guarda los códigos de recuperación en un lugar seguro, fuera de tu computadora. GitHub la exige a las cuentas que aportan código.") },
            { t: T("Keep your email private: in Settings → Emails tick “Keep my email addresses private”, copy the address that ends in @users.noreply.github.com and give it to Git.",
                   "Mantén tu email privado: en Settings → Emails marca “Keep my email addresses private”, copia la dirección que termina en @users.noreply.github.com y dásela a Git."),
              k: "sh", code: 'git config --global user.email "12345678+YOUR-USER@users.noreply.github.com"\ngit config --global user.email      # check' },
            { t: T("Install the GitHub CLI and sign in. Choose GitHub.com → HTTPS → “Login with a web browser”; it also lets Git push without asking for a password.",
                   "Instala la CLI de GitHub e inicia sesión. Elige GitHub.com → HTTPS → “Login with a web browser”; así Git también puede hacer push sin pedir contraseña."),
              k: "sh", code: { win: "winget install --id GitHub.cli -e\n# close and reopen PowerShell, then:\ngh auth login\ngh auth status", mac: "brew install gh\ngh auth login\ngh auth status", linux: "sudo apt install gh        # Ubuntu/Debian; other systems: cli.github.com\ngh auth login\ngh auth status" } },
            { t: T("Create the .gitignore file in the project folder with this content.", "Crea el archivo .gitignore en la carpeta del proyecto con este contenido."),
              k: ".gitignore", code: "# Python\n__pycache__/\n*.py[cod]\n.venv/\n.pytest_cache/\n.ruff_cache/\n.ipynb_checkpoints/\n\n# Secrets: never commit keys\n.env\n\n# Data and models are too big for Git\ndata/\nmodels/\nmlruns/" },
            { t: T("Commit it with a conventional message.", "Haz commit con un mensaje convencional."),
              k: "sh", code: 'git add .gitignore\ngit commit -m "chore: ignore venv, secrets, data and models"' },
            { t: T("Create the remote repository and push, in one command.", "Crea el repositorio remoto y haz push, en un solo comando."),
              k: "sh", code: "gh repo create {{PROJ}} --private --source . --remote origin --push\ngit remote -v" },
            { t: T("Without the CLI: create an empty repository on github.com (New repository, no README), then connect it. On Windows, Git for Windows opens a browser window to sign in on the first push. On macOS and Linux, use an SSH key: paste the printed public key in Settings → SSH and GPG keys → New SSH key.",
                   "Sin la CLI: crea un repositorio vacío en github.com (New repository, sin README) y conéctalo. En Windows, Git for Windows abre una ventana del navegador para iniciar sesión en el primer push. En macOS y Linux, usa una clave SSH: pega la clave pública que se imprime en Settings → SSH and GPG keys → New SSH key."),
              k: "sh", code: { win: "git remote add origin https://github.com/YOUR-USER/{{PROJ}}.git\ngit push -u origin main        # a browser window opens to sign in\ngit remote -v",
                               unix: 'ssh-keygen -t ed25519 -C "12345678+YOUR-USER@users.noreply.github.com"\ncat ~/.ssh/id_ed25519.pub        # copy this line into GitHub\nssh -T git@github.com            # answer "yes"; it greets your username\ngit remote add origin git@github.com:YOUR-USER/{{PROJ}}.git\ngit push -u origin main' } }
          ],
          tip: T("Never type your GitHub password in the terminal and never share your recovery codes or a token. If you accidentally commit a key, deleting the file is not enough: it stays in the history. Revoke the key and create a new one.", "Nunca escribas tu contraseña de GitHub en la terminal ni compartas tus códigos de recuperación o un token. Si subes una clave por accidente, borrar el archivo no basta: queda en el historial. Revoca la clave y crea otra."),
          quiz: { q: T("Why is data/ in .gitignore?", "¿Por qué data/ está en .gitignore?"),
            a: [T("Data is not important", "Los datos no importan"), T("Datasets are large and are downloaded again by a script, so Git does not need to store them", "Los datasets son grandes y un script los vuelve a descargar, así que Git no necesita guardarlos"), T("GitHub forbids CSV files", "GitHub prohíbe archivos CSV")], ok: 1,
            why: T("Git is for code and text. You commit the download script; the data can be rebuilt from it.", "Git es para código y texto. Se sube el script de descarga; los datos se reconstruyen con él.") }
        },
        advanced: {
          goal: T("Prepare the repository for teamwork: rules, templates and ownership.", "Preparar el repositorio para el trabajo en equipo: reglas, plantillas y responsables."),
          learn: T(
            "In a team, nobody pushes straight to main. A ruleset (Settings → Rules → Rulesets) can require a pull request, one approval and passing tests before merging. Templates make every pull request explain what changed and how it was checked, which is vital when a change can alter the model's metrics.",
            "En equipo nadie sube directo a main. Un ruleset (Settings → Rules → Rulesets) puede exigir pull request, una aprobación y tests en verde antes de fusionar. Las plantillas hacen que cada pull request explique qué cambió y cómo se comprobó, clave cuando un cambio puede alterar las métricas del modelo."
          ),
          steps: [
            { t: T("Add a pull request template.", "Añade una plantilla de pull request."),
              k: ".github/pull_request_template.md", code: "## What changed\n\n## Why\n\n## How I checked it\n- [ ] `uv run pytest` passes\n- [ ] Metrics on validation (POD / FAR / CSI) before → after:\n\n## Data or model impact\n- [ ] No change to labels or split\n- [ ] Model card updated if the model changed" },
            { t: T("Name who reviews each area with a CODEOWNERS file.", "Indica quién revisa cada área con un archivo CODEOWNERS."),
              k: ".github/CODEOWNERS", code: "# path                         reviewers\n/src/{{PKG}}/data/      @data-team-lead\n/src/{{PKG}}/models/    @ml-lead\n/configs/                      @ml-lead" },
            { t: T("Choose a licence and add it (for teaching projects MIT is common). On GitHub: Add file → Create new file → LICENSE → Choose a license template.", "Elige una licencia y añádela (en proyectos docentes es común MIT). En GitHub: Add file → Create new file → LICENSE → Choose a license template."),
              k: "sh", code: 'git pull\ngit log --oneline -3' }
          ],
          tip: T("Protect main from day one. Adding rules later, when ten branches already exist, is much harder.", "Protege main desde el primer día. Poner reglas después, con diez ramas abiertas, es mucho más difícil."),
          quiz: { q: T("What does a ruleset that requires a pull request prevent?", "¿Qué evita un ruleset que exige pull request?"),
            a: [T("Unreviewed changes landing directly on main", "Que cambios sin revisar lleguen directo a main"), T("Creating new branches", "Crear ramas nuevas"), T("Running tests", "Ejecutar tests")], ok: 0,
            why: T("Branches stay free; only the path into main is controlled.", "Las ramas siguen libres; solo se controla la entrada a main.") }
        },
        expert: {
          goal: T("Version large artefacts correctly and automate quality checks before every commit.", "Versionar bien los artefactos grandes y automatizar la calidad antes de cada commit."),
          learn: T(
            "Git stores every version of every file, so a 200 MB model retrained ten times becomes 2 GB of history. Use Git LFS for model files you must share, and DVC to version datasets by hash while the bytes live in cloud storage. pre-commit runs linters automatically, so style problems never reach review.",
            "Git guarda cada versión de cada archivo: un modelo de 200 MB reentrenado diez veces son 2 GB de historial. Usa Git LFS para modelos que debas compartir, y DVC para versionar datasets por hash mientras los bytes viven en almacenamiento en la nube. pre-commit ejecuta linters automáticamente y los problemas de estilo nunca llegan a la revisión."
          ),
          steps: [
            { t: T("Track exported models with Git LFS (install it from git-lfs.com first).", "Sigue los modelos exportados con Git LFS (instálalo antes desde git-lfs.com)."),
              k: "sh", code: 'git lfs install\ngit lfs track "*.onnx" "*.h5"\ngit add .gitattributes\ngit commit -m "build: track model files with git lfs"' },
            { t: T("Version the dataset with DVC (it stores a small .dvc pointer in Git).", "Versiona el dataset con DVC (guarda un pequeño puntero .dvc en Git)."),
              k: "sh", code: "uv add --dev dvc\nuv run dvc init\nuv run dvc add data/raw\ngit add data/raw.dvc .dvc .dvcignore\ngit commit -m \"build: version raw data with dvc\"" },
            { t: T("Configure pre-commit hooks with ruff.", "Configura hooks de pre-commit con ruff."),
              k: ".pre-commit-config.yaml", code: "repos:\n  - repo: https://github.com/astral-sh/ruff-pre-commit\n    rev: v0.8.4          # run `pre-commit autoupdate` to pin the latest\n    hooks:\n      - id: ruff\n        args: [--fix]\n      - id: ruff-format\n  - repo: https://github.com/pre-commit/pre-commit-hooks\n    rev: v5.0.0\n    hooks:\n      - id: check-added-large-files\n        args: [--maxkb=1024]\n      - id: detect-private-key" },
            { t: T("Install the hooks and run them on every file once.", "Instala los hooks y ejecútalos una vez sobre todos los archivos."),
              k: "sh", code: "uv add --dev pre-commit\nuv run pre-commit install\nuv run pre-commit autoupdate\nuv run pre-commit run --all-files" }
          ],
          tip: T("Note: data/ is in .gitignore, but `dvc add data/raw` writes data/raw.dvc. Change the rule to `data/*` plus `!data/*.dvc` so the pointer files are tracked.", "Ojo: data/ está en .gitignore, pero `dvc add data/raw` escribe data/raw.dvc. Cambia la regla a `data/*` más `!data/*.dvc` para que se sigan los punteros."),
          quiz: { q: T("What does Git keep when you use DVC for a dataset?", "¿Qué guarda Git cuando usas DVC para un dataset?"),
            a: [T("The full dataset, compressed", "El dataset completo, comprimido"), T("Nothing at all", "Nada"), T("A small pointer file with the data's hash", "Un pequeño archivo puntero con el hash de los datos")], ok: 2,
            why: T("The hash links each commit to exactly the data version it used: reproducibility without bloating Git.", "El hash une cada commit con la versión exacta de datos que usó: reproducibilidad sin inflar Git.") }
        }
      }
    },

    /* ───────────────────────── 2. GIT ───────────────────────── */
    {
      id: "git", icon: "branch", viz: "git",
      title: T("Git, branches & conventional commits", "Git, ramas y commits convencionales"),
      sub: T("Small steps, clear messages, one branch per idea.", "Pasos pequeños, mensajes claros, una rama por idea."),
      levels: {
        basic: {
          goal: T("Master the daily loop and write commit messages that follow Conventional Commits.", "Dominar el ciclo diario y escribir mensajes con Conventional Commits."),
          learn: T(
            "The daily loop is: change files → git status → git add → git commit. A conventional message looks like type(scope): what it does. The type says what kind of change it is: feat (new feature), fix (bug), docs, test, refactor (same behaviour, better code), chore (maintenance), perf, ci, build. Write the description in the imperative, as if completing “This commit will…”.",
            "El ciclo diario es: cambiar archivos → git status → git add → git commit. Un mensaje convencional tiene la forma tipo(ámbito): qué hace. El tipo dice qué clase de cambio es: feat (función nueva), fix (error), docs, test, refactor (mismo comportamiento, mejor código), chore (mantenimiento), perf, ci, build. Escribe la descripción en imperativo, como si completaras “Este commit va a…”."
          ),
          steps: [
            { t: T("See what changed and choose what to save.", "Mira qué cambió y elige qué guardar."),
              k: "sh", code: "git status\ngit diff\ngit add src/{{PKG}}/data/download.py" },
            { t: T("Commit with a conventional message. Examples from this project:", "Haz commit con un mensaje convencional. Ejemplos de este proyecto:"),
              k: "text", code: "feat(data): download daily ERA5 series from Open-Meteo\nfix(labels): use monthly local percentile instead of a global one\ntest(metrics): cover the case with zero extreme events\ndocs(readme): explain how to reproduce the model card\nrefactor(features): extract lag builder into its own function\nchore(deps): update xgboost to 3.x" },
            { t: T("Save and read the history as a graph.", "Guarda y lee el historial como un grafo."),
              k: "sh", code: 'git commit -m "feat(data): download daily ERA5 series from Open-Meteo"\ngit log --oneline --graph --decorate' }
          ],
          tip: T("One commit = one idea. If your message needs “and”, it is probably two commits.", "Un commit = una idea. Si tu mensaje necesita “y”, probablemente son dos commits."),
          quiz: { q: T("Which message follows Conventional Commits?", "¿Qué mensaje sigue Conventional Commits?"),
            a: [T("Fixed stuff", "Arreglé cosas"), T("fix(split): keep 2020–2024 only in the test set", "fix(split): keep 2020–2024 only in the test set"), T("UPDATE: final_final_v2", "UPDATE: final_final_v2")], ok: 1,
            why: T("It has a type, a scope and an imperative description that says exactly what changed.", "Tiene tipo, ámbito y una descripción imperativa que dice exactamente qué cambió.") }
        },
        intermediate: {
          goal: T("Work in feature branches and merge them through pull requests (GitHub Flow).", "Trabajar en ramas de funcionalidad y fusionarlas con pull requests (GitHub Flow)."),
          learn: T(
            "main must always work. Each task gets its own short-lived branch named type/short-description, for example feat/label-extremes or fix/split-leakage. When it is ready you open a pull request, someone reviews it, the tests run, and it is merged into main. Then the branch is deleted.",
            "main siempre debe funcionar. Cada tarea tiene su rama corta con nombre tipo/descripcion-corta, por ejemplo feat/label-extremes o fix/split-leakage. Cuando está lista abres un pull request, alguien lo revisa, corren los tests y se fusiona con main. Después se borra la rama."
          ),
          steps: [
            { t: T("Start from an up-to-date main and create the branch.", "Parte de un main actualizado y crea la rama."),
              k: "sh", code: "git switch main\ngit pull\ngit switch -c feat/label-extremes" },
            { t: T("Work in small commits, then publish the branch.", "Trabaja en commits pequeños y publica la rama."),
              k: "sh", code: 'git add src/{{PKG}}/data/labels.py tests/test_data.py\ngit commit -m "feat(labels): mark days above the local 99th percentile"\ngit push -u origin feat/label-extremes' },
            { t: T("Open the pull request (or use the button GitHub shows after the push).", "Abre el pull request (o usa el botón que GitHub muestra tras el push)."),
              k: "sh", code: "gh pr create --fill --base main" },
            { t: T("After the merge, clean up.", "Tras la fusión, limpia."),
              k: "sh", code: "git switch main\ngit pull\ngit branch -d feat/label-extremes" }
          ],
          tip: T("Short branches (one to three days) almost never conflict. Long branches always do.", "Las ramas cortas (uno a tres días) casi nunca chocan. Las largas siempre."),
          quiz: { q: T("Which is the best branch name for fixing data leakage in the split?", "¿Cuál es el mejor nombre de rama para arreglar una fuga de datos en el split?"),
            a: [T("juan-changes", "cambios-juan"), T("fix/split-leakage", "fix/split-leakage"), T("main2", "main2")], ok: 1,
            why: T("Type prefix plus a short description: anyone understands it in the branch list.", "Prefijo de tipo más descripción corta: cualquiera lo entiende en la lista de ramas.") }
        },
        advanced: {
          goal: T("Keep your branch in sync, resolve conflicts and tidy your history before review.", "Mantener la rama sincronizada, resolver conflictos y ordenar el historial antes de revisar."),
          learn: T(
            "While you work, main moves on. Rebasing replays your commits on top of the new main, which gives a straight history. If two people edited the same lines, Git stops and marks the conflict between <<<<<<< and >>>>>>>; you choose the right version, then continue. A breaking change gets a ! after the type and a BREAKING CHANGE footer.",
            "Mientras trabajas, main avanza. Hacer rebase reaplica tus commits sobre el main nuevo y deja un historial recto. Si dos personas editaron las mismas líneas, Git se detiene y marca el conflicto entre <<<<<<< y >>>>>>>; eliges la versión correcta y continúas. Un cambio incompatible lleva ! tras el tipo y un pie BREAKING CHANGE."
          ),
          steps: [
            { t: T("Bring the latest main under your branch.", "Trae el último main debajo de tu rama."),
              k: "sh", code: "git fetch origin\ngit rebase origin/main" },
            { t: T("If there is a conflict: edit the file, keep the correct lines, remove the markers, then continue.", "Si hay conflicto: edita el archivo, deja las líneas correctas, quita las marcas y continúa."),
              k: "sh", code: "git status                 # shows the conflicted files\ngit add src/{{PKG}}/data/split.py\ngit rebase --continue      # or: git rebase --abort to undo\ngit push --force-with-lease" },
            { t: T("Save half-finished work without committing, and fix the last commit message.", "Guarda trabajo a medias sin commit y corrige el último mensaje."),
              k: "sh", code: 'git stash push -m "wip: feature plots"\ngit stash pop\ngit commit --amend -m "feat(features): add 7-day rolling means"' },
            { t: T("A breaking change, written correctly.", "Un cambio incompatible, bien escrito."),
              k: "text", code: "feat(features)!: rename precipitation columns to *_mm\n\nBREAKING CHANGE: models trained before 2.0.0 expect the old column\nnames and must be retrained." }
          ],
          tip: T("--force-with-lease refuses to overwrite work a teammate pushed meanwhile. Never use plain --force on shared branches.", "--force-with-lease se niega a pisar trabajo que alguien subió mientras tanto. Nunca uses --force a secas en ramas compartidas."),
          quiz: { q: T("After `git rebase origin/main` Git reports a conflict. What do you do?", "Tras `git rebase origin/main` Git avisa de un conflicto. ¿Qué haces?"),
            a: [T("Delete the repository and clone it again", "Borrar el repositorio y clonarlo otra vez"), T("Edit the file, choose the correct lines, git add, git rebase --continue", "Editar el archivo, elegir las líneas correctas, git add, git rebase --continue"), T("Commit the file with the <<<<<<< markers", "Hacer commit del archivo con las marcas <<<<<<<")], ok: 1,
            why: T("A conflict is a question Git asks you: which version is right?", "Un conflicto es una pregunta de Git: ¿qué versión es la correcta?") }
        },
        expert: {
          goal: T("Automate versions and changelogs from commits, tag model releases and hunt regressions.", "Automatizar versiones y changelogs desde los commits, etiquetar releases del modelo y cazar regresiones."),
          learn: T(
            "Conventional Commits can be read by tools. Commitizen reads the history and bumps the semantic version: fix → patch (1.0.1), feat → minor (1.1.0), BREAKING CHANGE → major (2.0.0), and writes the CHANGELOG. Annotated tags mark which commit produced each published model. If a metric drops, git bisect does a binary search through the history to find the guilty commit.",
            "Las herramientas pueden leer los Conventional Commits. Commitizen lee el historial y sube la versión semántica: fix → patch (1.0.1), feat → minor (1.1.0), BREAKING CHANGE → major (2.0.0), y escribe el CHANGELOG. Las etiquetas anotadas marcan qué commit produjo cada modelo publicado. Si una métrica empeora, git bisect hace una búsqueda binaria en el historial para encontrar el commit culpable."
          ),
          steps: [
            { t: T("Install Commitizen, write commits interactively and bump the version.", "Instala Commitizen, escribe commits de forma guiada y sube la versión."),
              k: "sh", code: "uv add --dev commitizen\nuv run cz init          # choose cz_conventional_commits + pyproject.toml\nuv run cz commit\nuv run cz bump --changelog" },
            { t: T("Tag the commit that produced a delivered model.", "Etiqueta el commit que produjo un modelo entregado."),
              k: "sh", code: 'git tag -a model-rain-v1.2.0 -m "XGBoost rain extremes, CSI 0.41 on 2020-2024"\ngit push origin model-rain-v1.2.0' },
            { t: T("CSI dropped and you don't know why? Let bisect find the commit, using a script that fails when CSI < 0.35.", "¿Bajó el CSI y no sabes por qué? Que bisect encuentre el commit, con un script que falle si CSI < 0.35."),
              k: "sh", code: "git bisect start\ngit bisect bad HEAD\ngit bisect good model-rain-v1.2.0\ngit bisect run uv run python scripts/check_csi.py --min 0.35\ngit bisect reset" }
          ],
          tip: T("Enforce the format: add the commitizen hook to .pre-commit-config.yaml (stage commit-msg) so bad messages are rejected locally.", "Obliga el formato: añade el hook de commitizen en .pre-commit-config.yaml (stage commit-msg) para rechazar mensajes malos en local."),
          quiz: { q: T("Current version 1.4.2. The new commits are one fix and one feat. What does cz bump produce?", "Versión actual 1.4.2. Los commits nuevos son un fix y un feat. ¿Qué produce cz bump?"),
            a: [T("1.4.3", "1.4.3"), T("1.5.0", "1.5.0"), T("2.0.0", "2.0.0")], ok: 1,
            why: T("The highest change wins: a feat raises the minor version and resets the patch.", "Gana el cambio mayor: un feat sube la versión menor y reinicia el patch.") }
        }
      }
    },

    /* ───────────────────────── 3. UV ───────────────────────── */
    {
      id: "uv", icon: "bolt", viz: "uv",
      title: T("Python projects with uv", "Proyectos Python con uv"),
      sub: T("One fast tool for Python versions, dependencies, environments and commands.", "Una herramienta rápida para versiones de Python, dependencias, entornos y comandos."),
      levels: {
        basic: {
          goal: T("Install uv, create the package and run your first command inside the project environment.", "Instalar uv, crear el paquete y ejecutar tu primer comando dentro del entorno del proyecto."),
          learn: T(
            "uv replaces pip, venv, pyenv and pip-tools with one tool written in Rust. You declare what you need in pyproject.toml; uv resolves the exact versions into uv.lock and installs them in .venv. With uv run you never need to activate the environment by hand.",
            "uv sustituye a pip, venv, pyenv y pip-tools con una sola herramienta escrita en Rust. Declaras lo que necesitas en pyproject.toml; uv resuelve las versiones exactas en uv.lock y las instala en .venv. Con uv run nunca tienes que activar el entorno a mano."
          ),
          steps: [
            { t: T("Install uv and check it.", "Instala uv y compruébalo."),
              k: "sh", code: { win: 'powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"\n# reopen the terminal\nuv --version', mac: "curl -LsSf https://astral.sh/uv/install.sh | sh   # or: brew install uv\nuv --version", linux: "curl -LsSf https://astral.sh/uv/install.sh | sh\nuv --version" } },
            { t: T("Inside the project folder, create a packaged project with Python 3.12 (it keeps your README).", "Dentro de la carpeta del proyecto, crea un proyecto empaquetado con Python 3.12 (conserva tu README)."),
              k: "sh", code: { win: "Set-Location {{PATH}}\nuv init --package --python 3.12", unix: "cd {{PATH}}\nuv init --package --python 3.12" } },
            { t: T("Add the first libraries and run Python inside the environment.", "Añade las primeras librerías y ejecuta Python dentro del entorno."),
              k: "sh", code: 'uv add numpy pandas matplotlib requests\nuv run python -c "import pandas; print(pandas.__version__)"\nuv run {{PROJ}}' },
            { t: T("Save the step.", "Guarda el paso."),
              k: "sh", code: 'git add pyproject.toml uv.lock .python-version src\ngit commit -m "build: create package with uv and base dependencies"' }
          ],
          tip: T("Commit pyproject.toml, uv.lock and .python-version. Never commit .venv: anyone recreates it with uv sync.", "Sube pyproject.toml, uv.lock y .python-version. Nunca subas .venv: cualquiera lo recrea con uv sync."),
          quiz: { q: T("What is uv.lock for?", "¿Para qué sirve uv.lock?"),
            a: [T("It records the exact version of every package so everyone installs the same", "Registra la versión exacta de cada paquete para que todos instalen lo mismo"), T("It locks the folder so nobody can edit it", "Bloquea la carpeta para que nadie la edite"), T("It stores your password", "Guarda tu contraseña")], ok: 0,
            why: T("pyproject.toml says what you want (pandas>=2); uv.lock says what you got (pandas 3.1.2 and every sub-dependency).", "pyproject.toml dice lo que quieres (pandas>=2); uv.lock dice lo que obtuviste (pandas 3.1.2 y cada subdependencia).") }
        },
        intermediate: {
          goal: T("Manage Python versions, development dependencies and syncing between computers.", "Gestionar versiones de Python, dependencias de desarrollo y la sincronización entre equipos."),
          learn: T(
            "uv can download Python itself, so nobody fights with system installations. Tools that only developers need (pytest, ruff) go in the dev group and are not installed in production. When a teammate clones the repository, uv sync builds an identical .venv from uv.lock.",
            "uv puede descargar Python por sí mismo, así nadie pelea con instalaciones del sistema. Las herramientas que solo usan desarrolladores (pytest, ruff) van en el grupo dev y no se instalan en producción. Cuando alguien clona el repositorio, uv sync construye un .venv idéntico desde uv.lock."
          ),
          steps: [
            { t: T("Install and pin the Python version.", "Instala y fija la versión de Python."),
              k: "sh", code: "uv python install 3.12\nuv python pin 3.12\nuv run python --version" },
            { t: T("Add development tools.", "Añade herramientas de desarrollo."),
              k: "sh", code: "uv add --dev pytest ruff\nuv run ruff check .\nuv run pytest" },
            { t: T("This is what pyproject.toml now contains.", "Esto es lo que ahora contiene pyproject.toml."),
              k: "pyproject.toml", code: '[project]\nname = "{{PROJ}}"\nversion = "0.1.0"\nrequires-python = ">=3.12"\ndependencies = [\n    "matplotlib>=3.9",\n    "numpy>=2.0",\n    "pandas>=2.2",\n    "requests>=2.32",\n]\n\n[dependency-groups]\ndev = ["pytest>=8", "ruff>=0.8"]' },
            { t: T("On another computer (or after cloning) rebuild everything.", "En otra computadora (o tras clonar) reconstruye todo."),
              k: "sh", code: "git clone https://github.com/YOUR-USER/{{PROJ}}.git\ncd {{PROJ}}\nuv sync" }
          ],
          tip: T("If an editor asks for the interpreter, point it at .venv (VS Code: “Python: Select Interpreter”).", "Si un editor pide el intérprete, apúntalo a .venv (VS Code: “Python: Select Interpreter”)."),
          quiz: { q: T("Where does pytest belong?", "¿Dónde va pytest?"),
            a: [T("In the main dependencies", "En las dependencias principales"), T("In the dev group (uv add --dev)", "En el grupo dev (uv add --dev)"), T("Installed globally with sudo", "Instalado globalmente con sudo")], ok: 1,
            why: T("Users of the model don't need the test runner; only developers do.", "Quien usa el modelo no necesita el ejecutor de tests; solo quien desarrolla.") }
        },
        advanced: {
          goal: T("Expose a command-line tool, use dependency groups and inspect the dependency tree.", "Exponer una herramienta de línea de comandos, usar grupos de dependencias e inspeccionar el árbol."),
          learn: T(
            "A [project.scripts] entry turns a Python function into a terminal command, so the whole pipeline runs as ewai download, ewai train… Heavy deep-learning libraries go in their own group, so a student who only trains XGBoost does not download PyTorch. uvx runs a tool once without adding it to the project.",
            "Una entrada [project.scripts] convierte una función de Python en un comando de terminal: todo el pipeline corre como ewai download, ewai train… Las librerías pesadas de deep learning van en su propio grupo, así quien solo entrena XGBoost no descarga PyTorch. uvx ejecuta una herramienta una vez sin añadirla al proyecto."
          ),
          steps: [
            { t: T("Point the command to your CLI module.", "Apunta el comando a tu módulo CLI."),
              k: "pyproject.toml", code: '[project.scripts]\newai = "{{PKG}}.cli:main"' },
            { t: T("Put deep learning in its own group and install it only when needed.", "Pon el deep learning en su propio grupo e instálalo solo cuando haga falta."),
              k: "sh", code: "uv add --group dl torch\nuv sync                 # default: project + dev\nuv sync --group dl      # also installs torch\nuv run ewai --help" },
            { t: T("Understand and update dependencies.", "Entiende y actualiza dependencias."),
              k: "sh", code: "uv tree --depth 1\nuv lock --upgrade-package pandas\nuvx ruff format .       # one-off tool, not added to the project" }
          ],
          tip: T("Run `uv run ewai …` in docs and the README: it works on every OS without activating anything.", "Usa `uv run ewai …` en la documentación y el README: funciona en todos los sistemas sin activar nada."),
          quiz: { q: T("What does `uv sync --group dl` add?", "¿Qué añade `uv sync --group dl`?"),
            a: [T("Only the libraries in the dl dependency group, on top of the default ones", "Solo las librerías del grupo dl, además de las predeterminadas"), T("It deletes the dev tools", "Borra las herramientas dev"), T("It downloads a dataset", "Descarga un dataset")], ok: 0,
            why: T("Groups are opt-in layers, ideal for optional heavy stacks such as PyTorch.", "Los grupos son capas opcionales, ideales para pilas pesadas como PyTorch.") }
        },
        expert: {
          goal: T("Choose CPU or GPU builds per platform, lock CI to uv.lock and export for other tools.", "Elegir builds CPU o GPU por plataforma, atar la CI a uv.lock y exportar para otras herramientas."),
          learn: T(
            "PyTorch publishes different wheels for CPU and each CUDA version on its own index. uv lets you declare that index and use it only on some platforms. In CI, --locked fails if pyproject.toml and uv.lock disagree, which catches someone who forgot to commit the lock. uv export writes a requirements.txt for systems that do not have uv.",
            "PyTorch publica wheels distintos para CPU y cada versión de CUDA en su propio índice. uv te deja declarar ese índice y usarlo solo en algunas plataformas. En CI, --locked falla si pyproject.toml y uv.lock no coinciden, lo que detecta a quien olvidó subir el lock. uv export escribe un requirements.txt para sistemas sin uv."
          ),
          steps: [
            { t: T("Use the CUDA build of PyTorch on Linux and Windows, and the normal one on macOS.", "Usa el build CUDA de PyTorch en Linux y Windows, y el normal en macOS."),
              k: "pyproject.toml", code: '[[tool.uv.index]]\nname = "pytorch-cu124"\nurl = "https://download.pytorch.org/whl/cu124"\nexplicit = true\n\n[tool.uv.sources]\ntorch = [\n  { index = "pytorch-cu124", marker = "sys_platform == \'linux\' or sys_platform == \'win32\'" },\n]' },
            { t: T("Reproducible installs in CI and in containers.", "Instalaciones reproducibles en CI y contenedores."),
              k: "sh", code: "uv sync --locked          # fails if uv.lock is out of date\nuv run --frozen pytest -q # never touches the lock" },
            { t: T("Export pinned requirements for a platform without uv.", "Exporta requisitos fijados para una plataforma sin uv."),
              k: "sh", code: "uv export --format requirements-txt --no-dev > requirements.txt" }
          ],
          tip: T("Check that the GPU is visible before a long training run: `uv run python -c \"import torch; print(torch.cuda.is_available())\"`.", "Comprueba que la GPU es visible antes de un entrenamiento largo: `uv run python -c \"import torch; print(torch.cuda.is_available())\"`."),
          quiz: { q: T("A CI job runs `uv sync --locked` and fails. The most likely cause?", "Una CI ejecuta `uv sync --locked` y falla. ¿Causa más probable?"),
            a: [T("Someone edited pyproject.toml without committing the updated uv.lock", "Alguien editó pyproject.toml sin subir el uv.lock actualizado"), T("The GPU is too old", "La GPU es muy vieja"), T("The README is missing", "Falta el README")], ok: 0,
            why: T("--locked refuses to silently re-resolve: the lock must match the declared dependencies.", "--locked se niega a re-resolver en silencio: el lock debe coincidir con las dependencias declaradas.") }
        }
      }
    },

    /* ───────────────────────── 4. ENVIRONMENT ───────────────────────── */
    {
      id: "env", icon: "layers", viz: "env",
      title: T("Understand your environment", "Entiende tu entorno"),
      sub: T("Hardware, operating system, terminal, Python and secrets: who runs your code?", "Hardware, sistema operativo, terminal, Python y secretos: ¿quién ejecuta tu código?"),
      levels: {
        basic: {
          goal: T("Move around the terminal with confidence and know where your project lives.", "Moverte con seguridad en la terminal y saber dónde vive tu proyecto."),
          learn: T(
            "Every command runs “somewhere”: the current directory. Paths use \\ on Windows and / on macOS and Linux. PATH is the list of folders where the system looks for programs; if a command is “not found”, its folder is not in PATH or the terminal was opened before installing it.",
            "Cada comando se ejecuta “en algún sitio”: el directorio actual. Las rutas usan \\ en Windows y / en macOS y Linux. PATH es la lista de carpetas donde el sistema busca programas; si un comando “no se encuentra”, su carpeta no está en PATH o la terminal se abrió antes de instalarlo."
          ),
          steps: [
            { t: T("Where am I and what is here?", "¿Dónde estoy y qué hay aquí?"),
              k: "sh", code: { win: "Get-Location\nGet-ChildItem -Force\nSet-Location {{PATH}}", unix: "pwd\nls -la\ncd {{PATH}}" } },
            { t: T("Copy a folder path from the file manager to paste it in the setup box above.", "Copia la ruta de una carpeta desde el explorador para pegarla en el panel de arriba."),
              k: "text", code: { win: "File Explorer: select the folder → Shift + right-click → Copy as path", mac: "Finder: select the folder → Option + Command + C (Copy as pathname)", linux: "Files: open the folder → Ctrl + L shows the path → Ctrl + C\nor in the terminal: pwd" } },
            { t: T("See your PATH, one folder per line.", "Ve tu PATH, una carpeta por línea."),
              k: "sh", code: { win: "$env:Path -split ';'\nGet-Command uv, git", unix: "echo \"$PATH\" | tr ':' '\\n'\nwhich uv git" } }
          ],
          tip: T("If a command was just installed and is “not recognized”, close and reopen the terminal: PATH is read when it starts.", "Si un comando recién instalado “no se reconoce”, cierra y abre la terminal: PATH se lee al arrancar."),
          quiz: { q: T("A terminal says “uv: command not found” right after installing uv. First thing to try?", "La terminal dice “uv: command not found” justo tras instalar uv. ¿Qué pruebas primero?"),
            a: [T("Reinstall the operating system", "Reinstalar el sistema operativo"), T("Open a new terminal so it reloads PATH", "Abrir una terminal nueva para que recargue PATH"), T("Rename the project", "Renombrar el proyecto")], ok: 1,
            why: T("The installer adds uv to PATH, but running terminals keep the old value.", "El instalador añade uv al PATH, pero las terminales abiertas conservan el valor viejo.") }
        },
        intermediate: {
          goal: T("Know which Python runs your code and keep keys in environment variables, never in code.", "Saber qué Python ejecuta tu código y guardar las claves en variables de entorno, nunca en el código."),
          learn: T(
            "Each project has its own .venv, so library versions of one project never break another. Data services such as the Copernicus Climate Data Store need a personal key. Put it in a .env file (ignored by Git) and commit a .env.example with empty values so teammates know what to fill.",
            "Cada proyecto tiene su .venv, así las versiones de librerías de un proyecto nunca rompen otro. Servicios de datos como el Copernicus Climate Data Store piden una clave personal. Ponla en un archivo .env (ignorado por Git) y sube un .env.example con valores vacíos para que el equipo sepa qué rellenar."
          ),
          steps: [
            { t: T("Which Python am I really using?", "¿Qué Python estoy usando realmente?"),
              k: "sh", code: 'uv run python -c "import sys; print(sys.executable); print(sys.version)"' },
            { t: T("Create .env.example (committed) and copy it to .env (private).", "Crea .env.example (se sube) y cópialo a .env (privado)."),
              k: ".env.example", code: "# Copernicus Climate Data Store (https://cds.climate.copernicus.eu)\nCDSAPI_URL=https://cds.climate.copernicus.eu/api\nCDSAPI_KEY=\n# Where downloaded data is stored\nEWAI_DATA_DIR=data" },
            { t: T("Load it in Python.", "Cárgalo en Python."),
              k: "src/{{PKG}}/config.py", code: 'import os\nfrom pathlib import Path\n\nfrom dotenv import load_dotenv\n\nload_dotenv()  # reads .env if it exists\nDATA_DIR = Path(os.getenv("EWAI_DATA_DIR", "data"))\nRAW = DATA_DIR / "raw"\nPROCESSED = DATA_DIR / "processed"' },
            { t: T("Install the loader and copy the template.", "Instala el cargador y copia la plantilla."),
              k: "sh", code: { win: "uv add python-dotenv\nCopy-Item .env.example .env", unix: "uv add python-dotenv\ncp .env.example .env" } }
          ],
          tip: T("Mentally check every `git add`: if .env ever appears in `git status` as a new file, your .gitignore is wrong.", "Revisa cada `git add`: si .env aparece en `git status` como archivo nuevo, tu .gitignore está mal."),
          quiz: { q: T("Where should the CDS API key go?", "¿Dónde debe ir la clave de la API del CDS?"),
            a: [T("Directly in download.py", "Directamente en download.py"), T("In .env, which Git ignores, read with os.getenv", "En .env, que Git ignora, leída con os.getenv"), T("In the README", "En el README")], ok: 1,
            why: T("Code is shared; secrets are personal. Separate them.", "El código se comparte; los secretos son personales. Sepáralos.") }
        },
        advanced: {
          goal: T("Size the hardware: CPU, RAM, GPU and disk for gridded climate data, and make runs repeatable.", "Dimensionar el hardware: CPU, RAM, GPU y disco para datos climáticos en malla, y hacer ejecuciones repetibles."),
          learn: T(
            "Gridded data grows fast. One ERA5 global field at 0.25° has 721 × 1440 ≈ 1.04 million cells; at 4 bytes each that is about 4 MB per variable per time step, so 30 years of daily data is about 45 GB per variable. That is why you cut a region and a period first. A U-Net trains far faster on a GPU (NVIDIA CUDA or Apple MPS); XGBoost and Random Forest run well on a CPU. Fixed random seeds make two runs comparable.",
            "Los datos en malla crecen rápido. Un campo global de ERA5 a 0,25° tiene 721 × 1440 ≈ 1,04 millones de celdas; a 4 bytes cada una son unos 4 MB por variable y paso de tiempo, así que 30 años diarios son unos 45 GB por variable. Por eso primero recortas región y periodo. Una U-Net entrena mucho más rápido en GPU (NVIDIA CUDA o Apple MPS); XGBoost y Random Forest van bien en CPU. Fijar semillas aleatorias hace comparables dos ejecuciones."
          ),
          steps: [
            { t: T("Check the machine.", "Revisa la máquina."),
              k: "sh", code: { win: "Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores\n(Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory / 1GB\nnvidia-smi", mac: "sysctl -n machdep.cpu.brand_string hw.ncpu\nsysctl -n hw.memsize | awk '{print $1/1073741824 \" GB\"}'\ndf -h .", linux: "lscpu | head -15\nfree -h\ndf -h .\nnvidia-smi" } },
            { t: T("Ask PyTorch which accelerator it can use.", "Pregunta a PyTorch qué acelerador puede usar."),
              k: "sh", code: 'uv run python -c "import torch; print(\'cuda\', torch.cuda.is_available(), \'mps\', torch.backends.mps.is_available())"' },
            { t: T("Fix the seeds at the start of every training script.", "Fija las semillas al inicio de cada script de entrenamiento."),
              k: "src/{{PKG}}/utils.py", code: "import os\nimport random\n\nimport numpy as np\n\n\ndef set_seed(seed: int = 42) -> None:\n    random.seed(seed)\n    np.random.seed(seed)\n    os.environ[\"PYTHONHASHSEED\"] = str(seed)\n    try:\n        import torch\n        torch.manual_seed(seed)\n        torch.cuda.manual_seed_all(seed)\n    except ImportError:\n        pass" }
          ],
          tip: T("Estimate before you download: cells × time steps × variables × 4 bytes. If it does not fit in RAM, you need chunks (xarray + dask) or a smaller region.", "Estima antes de descargar: celdas × pasos de tiempo × variables × 4 bytes. Si no cabe en RAM, necesitas trozos (xarray + dask) o una región menor."),
          quiz: { q: T("Which model benefits most from a GPU?", "¿Qué modelo aprovecha más una GPU?"),
            a: [T("Random Forest on 30 station features", "Random Forest con 30 variables de estación"), T("U-Net on stacks of weather maps", "U-Net sobre pilas de mapas meteorológicos"), T("A percentile threshold", "Un umbral de percentil")], ok: 1,
            why: T("Convolutions over millions of pixels are massively parallel: exactly what GPUs do.", "Las convoluciones sobre millones de píxeles son masivamente paralelas: justo lo que hacen las GPU.") }
        },
        expert: {
          goal: T("Make the environment itself reproducible: containers, continuous integration and remote compute.", "Hacer reproducible el propio entorno: contenedores, integración continua y cómputo remoto."),
          learn: T(
            "“It works on my machine” ends when the environment is code. A Dockerfile pins the operating system; GitHub Actions runs lint and tests on every pull request in a clean machine; on Windows, WSL2 gives you a real Linux with GPU support for tools that assume Linux. For big training runs the same container goes to a cloud GPU or a university cluster.",
            "“En mi máquina funciona” se acaba cuando el entorno es código. Un Dockerfile fija el sistema operativo; GitHub Actions ejecuta lint y tests en cada pull request en una máquina limpia; en Windows, WSL2 te da un Linux real con GPU para herramientas que asumen Linux. Para entrenamientos grandes el mismo contenedor va a una GPU en la nube o al clúster de la universidad."
          ),
          steps: [
            { t: T("Continuous integration on every push and pull request.", "Integración continua en cada push y pull request."),
              k: ".github/workflows/ci.yml", code: "name: ci\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: astral-sh/setup-uv@v6\n      - run: uv sync --locked\n      - run: uv run ruff check .\n      - run: uv run pytest -q" },
            { t: T("A small image that installs exactly uv.lock.", "Una imagen pequeña que instala exactamente uv.lock."),
              k: "Dockerfile", code: "FROM python:3.12-slim\nCOPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/\nWORKDIR /app\nCOPY pyproject.toml uv.lock ./\nRUN uv sync --locked --no-dev --no-install-project\nCOPY . .\nRUN uv sync --locked --no-dev\nCMD [\"uv\", \"run\", \"ewai\", \"--help\"]" },
            { t: T("Build and run it.", "Constrúyela y ejecútala."),
              k: "sh", code: { win: "wsl --install              # once, gives you Ubuntu on Windows\ndocker build -t {{PROJ}} .\ndocker run --rm -v ${PWD}/data:/app/data {{PROJ}} uv run ewai train", unix: "docker build -t {{PROJ}} .\ndocker run --rm -v \"$PWD/data\":/app/data {{PROJ}} uv run ewai train" } }
          ],
          tip: T("Copying pyproject.toml and uv.lock before the code lets Docker cache the slow dependency layer; editing code then rebuilds in seconds.", "Copiar pyproject.toml y uv.lock antes del código permite a Docker cachear la capa lenta de dependencias; editar código reconstruye en segundos."),
          quiz: { q: T("What does the CI workflow guarantee?", "¿Qué garantiza el flujo de CI?"),
            a: [T("That the model is accurate", "Que el modelo es preciso"), T("That every change installs from the lock and passes lint and tests on a clean machine", "Que cada cambio instala desde el lock y pasa lint y tests en una máquina limpia"), T("That nobody can push", "Que nadie puede hacer push")], ok: 1,
            why: T("CI checks the code; model quality is checked by the evaluation step and its tests.", "La CI revisa el código; la calidad del modelo la revisa la evaluación y sus tests.") }
        }
      }
    },

    /* ───────────────────────── 5. PROBLEM LOGIC ───────────────────────── */
    {
      id: "logic", icon: "storm", viz: "logic",
      title: T("Understand the problem", "Entiende el problema"),
      sub: T("What is “extreme”, why it is rare, and why rarity breaks naive models.", "Qué es “extremo”, por qué es raro y por qué esa rareza rompe los modelos ingenuos."),
      levels: {
        basic: {
          goal: T("Understand why a model trained on normal weather fails exactly on extreme days.", "Entender por qué un modelo entrenado con tiempo normal falla justo en los días extremos."),
          learn: T(
            "Extreme events (heavy rain, heatwaves, violent gusts) are rare by definition: often 1 day in 100 or fewer. If you train without labelling them, the model sees 99 normal days for each extreme one and learns that “normal” is almost always right. A model that always says “normal” reaches 99% accuracy and catches zero events. Move the slider in the chart: the rarer the event, the bigger the trap.",
            "Los eventos extremos (lluvia intensa, olas de calor, rachas violentas) son raros por definición: a menudo 1 día de cada 100 o menos. Si entrenas sin etiquetarlos, el modelo ve 99 días normales por cada extremo y aprende que “normal” casi siempre acierta. Un modelo que siempre dice “normal” logra un 99% de exactitud y no detecta ningún evento. Mueve el control del gráfico: cuanto más raro el evento, mayor la trampa."
          ),
          steps: [
            { t: T("Write the problem in one sentence in the README. Example:", "Escribe el problema en una frase en el README. Ejemplo:"),
              k: "README.md", code: "## Problem\nGiven the weather of the previous days at a location, predict whether\ntomorrow will be an extreme precipitation day (above the local 99th\npercentile for that month). Success = catching extremes (high POD)\nwithout flooding users with false alarms (low FAR)." },
            { t: T("List the three possible outcomes for an extreme day and the cost of each.", "Enumera los resultados posibles en un día extremo y el coste de cada uno."),
              k: "text", code: "detection (hit)   : extreme happened, we warned       → people prepared\nmiss (escape)     : extreme happened, no warning      → damage, danger\nfalse alarm       : we warned, nothing happened       → lost trust\ncorrect negative  : normal day, no warning            → nothing to do" }
          ],
          tip: T("Accuracy is the wrong compass for rare events. From now on you will judge models by detections, misses and false alarms.", "La exactitud es la brújula equivocada para eventos raros. A partir de ahora juzgarás los modelos por detecciones, escapes y falsas alarmas."),
          quiz: { q: T("A model always predicts “no extreme”. Extremes are 1% of days. Its accuracy is…", "Un modelo siempre predice “no extremo”. Los extremos son el 1% de los días. Su exactitud es…"),
            a: [T("99%, and it is useless", "99%, y es inútil"), T("1%", "1%"), T("50%", "50%")], ok: 0,
            why: T("It is right on every normal day and misses every extreme: high accuracy, zero detections.", "Acierta todos los días normales y falla todos los extremos: exactitud alta, cero detecciones.") }
        },
        intermediate: {
          goal: T("Turn “extreme” into a precise, testable labelling rule.", "Convertir “extremo” en una regla de etiquetado precisa y comprobable."),
          learn: T(
            "There are three families of labels. Absolute thresholds (for example ≥ 50 mm of rain in 24 h) are easy to explain but ignore climate: 50 mm is ordinary in a monsoon and exceptional in a desert. Relative thresholds use the local percentile for that place and month, which is what climate science prefers. Duration rules add persistence: a heatwave is at least 3 consecutive days above the local 90th percentile of maximum temperature. Catalogues of real events (EM-DAT, NOAA Storm Events, national warnings) let you cross-check the labels.",
            "Hay tres familias de etiquetas. Los umbrales absolutos (por ejemplo ≥ 50 mm de lluvia en 24 h) son fáciles de explicar pero ignoran el clima: 50 mm es normal en un monzón y excepcional en un desierto. Los umbrales relativos usan el percentil local de ese lugar y mes, lo que prefiere la ciencia del clima. Las reglas de duración añaden persistencia: una ola de calor son al menos 3 días seguidos sobre el percentil 90 local de la temperatura máxima. Los catálogos de eventos reales (EM-DAT, NOAA Storm Events, avisos nacionales) permiten contrastar las etiquetas."
          ),
          steps: [
            { t: T("Implement the rule. Thresholds are learned from the training years only.", "Implementa la regla. Los umbrales se aprenden solo de los años de entrenamiento."),
              k: "src/{{PKG}}/data/labels.py", code: "import pandas as pd\n\n\ndef label_extremes(df: pd.DataFrame, col: str, q: float = 0.99,\n                   min_days: int = 1, train_end: str = \"2014\") -> pd.Series:\n    \"\"\"True on days where `col` exceeds the local q-quantile of its calendar month.\n\n    The thresholds are learned ONLY from the training years (<= train_end)\n    so that validation and test data never leak into the labels.\n    \"\"\"\n    ref = df.loc[:train_end, col]\n    thr_by_month = ref.groupby(ref.index.month).quantile(q)\n    thr = pd.Series(df.index.month, index=df.index).map(thr_by_month)\n    above = df[col] > thr\n    if min_days == 1:\n        return above\n    run_id = (above != above.shift()).cumsum()          # id per consecutive run\n    run_len = above.groupby(run_id).transform(\"size\")   # length of each run\n    return above & (run_len >= min_days)" },
            { t: T("Use it for two kinds of events.", "Úsala para dos tipos de eventos."),
              k: "py", code: "df[\"heavy_rain\"] = label_extremes(df, \"precipitation_sum\", q=0.99)\ndf[\"heatwave\"] = label_extremes(df, \"temperature_2m_max\", q=0.90, min_days=3)\nprint(df[[\"heavy_rain\", \"heatwave\"]].mean())   # share of extreme days" }
          ],
          tip: T("Write the rule in the README and in the model card. A model is only as meaningful as its label definition.", "Escribe la regla en el README y en la ficha del modelo. Un modelo solo significa lo que significa su definición de etiqueta."),
          quiz: { q: T("Why use a local, monthly percentile instead of one fixed mm value?", "¿Por qué usar un percentil local y mensual en lugar de un valor fijo en mm?"),
            a: [T("Because it is faster to compute", "Porque se calcula más rápido"), T("Because “extreme” depends on the usual climate of each place and season", "Porque “extremo” depende del clima habitual de cada lugar y estación"), T("Because millimetres are not accurate", "Porque los milímetros no son precisos")], ok: 1,
            why: T("20 mm in July in a dry climate can be historic; 20 mm in a rainy autumn can be routine.", "20 mm en julio en clima seco puede ser histórico; 20 mm en un otoño lluvioso, rutina.") }
        },
        advanced: {
          goal: T("Frame the learning task correctly and avoid information leaks.", "Plantear bien la tarea de aprendizaje y evitar fugas de información."),
          learn: T(
            "Choose the question: classification (will there be an extreme tomorrow at this station?), regression (how many mm?) or segmentation (which pixels of the map will be extreme?), which is the U-Net case. Define the lead time: features may only use information available before the prediction moment. Leakage happens when the model sees the future: thresholds or scalers fitted on all years, features computed with today's value, or a random split where neighbouring, almost identical days end up in train and test.",
            "Elige la pregunta: clasificación (¿habrá un extremo mañana en esta estación?), regresión (¿cuántos mm?) o segmentación (¿qué píxeles del mapa serán extremos?), que es el caso de la U-Net. Define el plazo de predicción: las variables solo pueden usar información disponible antes del momento de predecir. Hay fuga cuando el modelo ve el futuro: umbrales o escaladores ajustados con todos los años, variables calculadas con el valor de hoy, o un split aleatorio donde días vecinos casi idénticos caen en train y en test."
          ),
          steps: [
            { t: T("Write the task contract.", "Escribe el contrato de la tarea."),
              k: "configs/task.yaml", code: "task: classification          # classification | regression | segmentation\ntarget: heavy_rain            # label column\nlead_time_days: 1             # predict D+1 using data up to D\nunit: station                 # station (points) | grid (maps)\nlabel_rule: monthly local p99 of precipitation_sum, thresholds from 1991-2014" },
            { t: T("Check for leakage with a test: features at day t must not change if you edit day t. (sample_df is a pytest fixture with a few weeks of data, defined in tests/conftest.py.)", "Comprueba la fuga con un test: las variables del día t no deben cambiar si editas el día t. (sample_df es un fixture de pytest con unas semanas de datos, definido en tests/conftest.py.)"),
              k: "tests/test_no_leak.py", code: "from {{PKG}}.features import make_features\n\n\ndef test_features_ignore_today(sample_df):\n    a = make_features(sample_df)\n    changed = sample_df.copy()\n    changed.iloc[-1] = changed.iloc[-1] * 100   # alter the last day\n    b = make_features(changed)\n    assert a.iloc[-1].equals(b.iloc[-1])        # its features must not move" }
          ],
          tip: T("Suspiciously good results (CSI > 0.9 on rare events) almost always mean leakage, not genius.", "Resultados sospechosamente buenos (CSI > 0,9 en eventos raros) casi siempre son fuga, no genialidad."),
          quiz: { q: T("Which of these is leakage?", "¿Cuál de estas es una fuga?"),
            a: [T("Computing the 99th percentile threshold with all years, including the test years", "Calcular el umbral del percentil 99 con todos los años, incluidos los de test"), T("Using yesterday's rain as a feature", "Usar la lluvia de ayer como variable"), T("Training on 1991–2014", "Entrenar con 1991–2014")], ok: 0,
            why: T("The test years influenced the labels, so the evaluation is no longer a blind exam.", "Los años de test influyeron en las etiquetas: la evaluación ya no es un examen a ciegas.") }
        },
        expert: {
          goal: T("Handle the hard parts: changing climate, compound events, asymmetric costs and calibrated probabilities.", "Abordar lo difícil: clima cambiante, eventos compuestos, costes asimétricos y probabilidades calibradas."),
          learn: T(
            "The climate is not stationary: with warming, yesterday's 99th percentile of temperature is exceeded more often, so test years will have more labelled extremes than training years. Compound events (heat plus drought, storm surge plus rain) need joint labels. A miss and a false alarm do not cost the same; choose the decision threshold with a cost–loss ratio agreed with users. Finally, a model that says “70%” should be right about 70% of the time: check calibration with a reliability diagram and the Brier score.",
            "El clima no es estacionario: con el calentamiento, el percentil 99 de temperatura de ayer se supera más a menudo, así que los años de test tendrán más extremos etiquetados que los de entrenamiento. Los eventos compuestos (calor más sequía, marea de tormenta más lluvia) necesitan etiquetas conjuntas. Un escape y una falsa alarma no cuestan lo mismo; elige el umbral de decisión con una relación coste–pérdida acordada con los usuarios. Por último, un modelo que dice “70%” debería acertar cerca del 70% de las veces: comprueba la calibración con un diagrama de fiabilidad y el Brier score."
          ),
          steps: [
            { t: T("Measure the trend in the label rate per year.", "Mide la tendencia de la tasa de etiquetas por año."),
              k: "py", code: "rate = df[\"heatwave\"].groupby(df.index.year).mean()\nprint(rate.loc[:2014].mean(), rate.loc[2020:].mean())   # train vs test era" },
            { t: T("Pick the threshold by expected cost on validation.", "Elige el umbral por coste esperado en validación."),
              k: "py", code: "import numpy as np\nfrom {{PKG}}.evaluation.metrics import event_scores\n\nCOST_MISS, COST_FALSE_ALARM = 10.0, 1.0      # agreed with users\n\ndef expected_cost(t):\n    s = event_scores(y_val, p_val >= t)\n    return COST_MISS * s.misses + COST_FALSE_ALARM * s.false_alarms\n\nbest_t = min(np.arange(0.02, 0.98, 0.02), key=expected_cost)" },
            { t: T("Check calibration.", "Comprueba la calibración."),
              k: "py", code: "from sklearn.calibration import calibration_curve\nfrom sklearn.metrics import brier_score_loss\n\nfrac_pos, mean_pred = calibration_curve(y_val, p_val, n_bins=10, strategy=\"quantile\")\nprint(\"Brier:\", brier_score_loss(y_val, p_val))" }
          ],
          tip: T("Report the label rate of each split in the model card. If test has twice the extremes of train, say it.", "Indica la tasa de etiquetas de cada split en la ficha. Si test tiene el doble de extremos que train, dilo."),
          quiz: { q: T("Users say a missed flood costs 10 times more than a false alarm. The decision threshold should…", "Los usuarios dicen que una inundación no avisada cuesta 10 veces más que una falsa alarma. El umbral de decisión debería…"),
            a: [T("Go up, to warn less", "Subir, para avisar menos"), T("Go down, accepting more false alarms to miss fewer events", "Bajar, aceptando más falsas alarmas para escapar menos eventos"), T("Stay at 0.5 always", "Quedarse siempre en 0,5")], ok: 1,
            why: T("0.5 is only optimal when both errors cost the same.", "0,5 solo es óptimo si ambos errores cuestan lo mismo.") }
        }
      }
    },

    /* ───────────────────────── 6. ARCHITECTURE ───────────────────────── */
    {
      id: "arch", icon: "net", viz: "arch",
      title: T("Project architecture", "Arquitectura del proyecto"),
      sub: T("Folders, pipeline stages and the right model for each question, with its reasons.", "Carpetas, etapas del pipeline y el modelo adecuado para cada pregunta, con sus razones."),
      levels: {
        basic: {
          goal: T("Create a folder structure where every file has an obvious place.", "Crear una estructura de carpetas donde cada archivo tenga un lugar evidente."),
          learn: T(
            "The project is a pipeline: download → label → features → split → train → evaluate → export → register. Code lives in src/, data in data/ (raw is never edited, processed is regenerated), exported models in models/, experiments in notebooks/, settings in configs/ and tests in tests/.",
            "El proyecto es un pipeline: descargar → etiquetar → variables → separar → entrenar → evaluar → exportar → registrar. El código vive en src/, los datos en data/ (raw nunca se edita, processed se regenera), los modelos exportados en models/, los experimentos en notebooks/, la configuración en configs/ y los tests en tests/."
          ),
          steps: [
            { t: T("Target structure.", "Estructura objetivo."),
              k: "text", code: "{{PROJ}}/\n├── pyproject.toml · uv.lock · README.md · .gitignore · .env.example\n├── configs/default.yaml        # region, years, thresholds, model params\n├── data/                       # not in Git\n│   ├── raw/                    # downloaded as-is, never edited\n│   └── processed/              # labelled tables / grids\n├── models/                     # exported .onnx / .h5 + card.json\n├── notebooks/                  # exploration only\n├── src/{{PKG}}/\n│   ├── cli.py                  # ewai download | label | train | evaluate | export\n│   ├── config.py\n│   ├── data/      download.py · labels.py · split.py\n│   ├── features.py\n│   ├── models/    tabular.py (RF / XGBoost) · unet.py\n│   ├── evaluation/metrics.py\n│   └── registry/model_manager.py\n└── tests/" },
            { t: T("Create the folders.", "Crea las carpetas."),
              k: "sh", code: { win: "$p = \"src/{{PKG}}\"\nNew-Item -ItemType Directory -Force configs, data/raw, data/processed, models, notebooks, tests, \"$p/data\", \"$p/models\", \"$p/evaluation\", \"$p/registry\"\n\"data\",\"models\",\"evaluation\",\"registry\" | ForEach-Object { New-Item -Force \"$p/$_/__init__.py\" }", unix: "mkdir -p configs data/{raw,processed} models notebooks tests src/{{PKG}}/{data,models,evaluation,registry}\ntouch src/{{PKG}}/{data,models,evaluation,registry}/__init__.py" } },
            { t: T("Commit the skeleton.", "Haz commit del esqueleto."),
              k: "sh", code: 'git add src tests configs\ngit commit -m "chore: create project skeleton"' }
          ],
          tip: T("Notebooks are for exploring. When a cell becomes important, move it into src/ as a function with a test.", "Los notebooks son para explorar. Cuando una celda se vuelve importante, pásala a src/ como función con test."),
          quiz: { q: T("Where does the code that computes extreme labels go?", "¿Dónde va el código que calcula las etiquetas de extremos?"),
            a: [T("In a notebook cell", "En una celda de notebook"), T("In src/{{PKG}}/data/labels.py, with a test", "En src/{{PKG}}/data/labels.py, con un test"), T("In data/raw", "En data/raw")], ok: 1,
            why: T("Logic that the model depends on must be importable, testable and reviewed.", "La lógica de la que depende el modelo debe ser importable, testeable y revisada.") }
        },
        intermediate: {
          goal: T("Drive the pipeline from one configuration file and one command-line entry point.", "Dirigir el pipeline desde un archivo de configuración y un único punto de entrada en terminal."),
          learn: T(
            "Hard-coded numbers hidden in scripts are the main cause of “I can't reproduce last week's result”. Put the region, years, label rule, split and hyperparameters in configs/default.yaml, and let a small CLI run each stage. Changing an experiment becomes changing a file that Git tracks.",
            "Los números escritos dentro de los scripts son la causa principal de “no puedo reproducir el resultado de la semana pasada”. Pon región, años, regla de etiquetas, split e hiperparámetros en configs/default.yaml, y deja que una CLI pequeña ejecute cada etapa. Cambiar un experimento pasa a ser cambiar un archivo que Git sigue."
          ),
          steps: [
            { t: T("The configuration.", "La configuración."),
              k: "configs/default.yaml", code: "location: {name: Madrid, latitude: 40.42, longitude: -3.70}\nperiod: {start: \"1991-01-01\", end: \"2024-12-31\"}\nvariables: [temperature_2m_max, precipitation_sum, wind_gusts_10m_max]\nlabel: {column: precipitation_sum, quantile: 0.99, min_days: 1}\nsplit: {train_end: \"2014\", val_end: \"2019\"}   # test = 2020-2024\nmodel:\n  kind: xgboost            # xgboost | random_forest | unet\n  params: {max_depth: 4, learning_rate: 0.03, n_estimators: 2000}\nseed: 42" },
            { t: T("A small CLI with one sub-command per stage.", "Una CLI pequeña con un subcomando por etapa."),
              k: "src/{{PKG}}/cli.py", code: "import argparse\n\nimport yaml\n\n\ndef main() -> None:\n    parser = argparse.ArgumentParser(prog=\"ewai\", description=\"Extreme weather AI pipeline\")\n    parser.add_argument(\"stage\", choices=[\"download\", \"label\", \"train\", \"evaluate\", \"export\"])\n    parser.add_argument(\"--config\", default=\"configs/default.yaml\")\n    args = parser.parse_args()\n    cfg = yaml.safe_load(open(args.config, encoding=\"utf-8\"))\n    print(f\"Running {args.stage} for {cfg['location']['name']}\")\n    # from .data import download; download.run(cfg)  ... one call per stage" },
            { t: T("Run it.", "Ejecútala."),
              k: "sh", code: "uv add pyyaml\nuv run ewai download --config configs/default.yaml" }
          ],
          tip: T("Save a copy of the exact config next to every exported model. The card can then say precisely how it was trained.", "Guarda una copia exacta de la config junto a cada modelo exportado. Así la ficha dice con precisión cómo se entrenó."),
          quiz: { q: T("Main advantage of the YAML config?", "¿Ventaja principal de la config YAML?"),
            a: [T("Experiments are versioned and reproducible without editing code", "Los experimentos quedan versionados y reproducibles sin editar código"), T("YAML is faster than Python", "YAML es más rápido que Python"), T("It hides the parameters from the team", "Oculta los parámetros al equipo")], ok: 0,
            why: T("A diff of the config file shows exactly what changed between two experiments.", "Un diff del archivo de config muestra exactamente qué cambió entre dos experimentos.") }
        },
        advanced: {
          goal: T("Choose the model architecture and justify it: U-Net for maps, Random Forest or XGBoost for points.", "Elegir la arquitectura del modelo y justificarla: U-Net para mapas, Random Forest o XGBoost para puntos."),
          learn: T(
            "Maps in, map out → convolutional network / U-Net. Convolutions read spatial patterns (fronts, cyclones, moisture plumes) wherever they appear; the U-Net encoder compresses the map to capture context, and the decoder with skip connections recovers fine detail, producing a per-pixel probability of extreme. It needs gridded data (ERA5, radar) and a GPU. Station data in, one answer per point → Random Forest or XGBoost. Tabular features (lags, rolling means, season) suit trees; they train in seconds on a CPU, work with a few thousand samples, handle non-linear interactions, give feature importance, and handle imbalance with class_weight or scale_pos_weight. Always start with baselines: climatology and persistence (“tomorrow like today”). A model that does not beat them is not useful.",
            "Mapas que entran, mapa que sale → red convolucional / U-Net. Las convoluciones leen patrones espaciales (frentes, ciclones, ríos de humedad) donde aparezcan; el codificador de la U-Net comprime el mapa para captar contexto y el decodificador con conexiones de salto recupera el detalle fino, dando una probabilidad de extremo por píxel. Necesita datos en malla (ERA5, radar) y GPU. Datos de estación, una respuesta por punto → Random Forest o XGBoost. Las variables tabulares (retardos, medias móviles, estación del año) encajan con árboles; entrenan en segundos en CPU, funcionan con unos miles de muestras, captan interacciones no lineales, dan importancia de variables y manejan el desbalance con class_weight o scale_pos_weight. Empieza siempre con referencias: climatología y persistencia (“mañana como hoy”). Un modelo que no las supera no sirve."
          ),
          steps: [
            { t: T("Decision table to copy into your README.", "Tabla de decisión para copiar en tu README."),
              k: "text", code: "question                      data                 model            why\n───────────────────────────── ──────────────────── ──────────────── ─────────────────────────────\nwhere will it be extreme?     gridded fields       CNN / U-Net      spatial patterns, pixel masks\nwill station X be extreme?    station time series  XGBoost          strong on tabular, imbalance\nsame, small data, explainable station time series  Random Forest    robust, few hyperparameters\nreference to beat             any                  persistence /    if you can't beat it,\n                                                   climatology      the model adds nothing" },
            { t: T("The model interface: every model exposes the same methods, so the pipeline does not care which one it trains.", "La interfaz de modelo: todos exponen los mismos métodos, así el pipeline no depende de cuál entrena."),
              k: "src/{{PKG}}/models/base.py", code: "from pathlib import Path\nfrom typing import Protocol\n\nimport numpy as np\n\n\nclass ExtremeModel(Protocol):\n    name: str\n\n    def fit(self, X_train, y_train, X_val, y_val) -> dict: ...      # returns training log\n    def predict_proba(self, X) -> np.ndarray: ...                    # P(extreme)\n    def export(self, path: Path) -> Path: ...                        # .onnx or .h5" }
          ],
          tip: T("Write the “why” of your choice in the model card under “architecture rationale”: the brief asks for it explicitly.", "Escribe el “porqué” de tu elección en la ficha, en “justificación de arquitectura”: el encargo lo pide explícitamente."),
          quiz: { q: T("You have 30 years of daily data from 12 stations and want a yes/no per station. Best first model?", "Tienes 30 años de datos diarios de 12 estaciones y quieres un sí/no por estación. ¿Mejor primer modelo?"),
            a: [T("A U-Net", "Una U-Net"), T("XGBoost or Random Forest on lagged features, compared to persistence", "XGBoost o Random Forest con variables retardadas, comparado con persistencia"), T("A large language model", "Un modelo de lenguaje grande")], ok: 1,
            why: T("Points and tabular features: trees are fast, strong and explainable. A U-Net needs maps.", "Puntos y variables tabulares: los árboles son rápidos, fuertes y explicables. Una U-Net necesita mapas.") }
        },
        expert: {
          goal: T("Design for change: a model registry layout, tracked experiments and a pipeline you can re-run end to end.", "Diseñar para el cambio: estructura de registro de modelos, experimentos trazados y un pipeline re-ejecutable de punta a punta."),
          learn: T(
            "Separate what changes at different speeds. Data access, labelling, features, models, evaluation and the registry are independent modules that talk through plain data (DataFrames, arrays, file paths). ModelManager is the only component that writes models/ and it never overwrites: every version is a folder with the model file and its card. Experiment trackers (MLflow) record every run; the registry keeps only what you deliver.",
            "Separa lo que cambia a distinto ritmo. Acceso a datos, etiquetado, variables, modelos, evaluación y registro son módulos independientes que se comunican con datos simples (DataFrames, arrays, rutas). ModelManager es el único componente que escribe en models/ y nunca sobrescribe: cada versión es una carpeta con el archivo del modelo y su ficha. Los trackers de experimentos (MLflow) registran cada ejecución; el registro guarda solo lo que entregas."
          ),
          steps: [
            { t: T("Registry layout.", "Estructura del registro."),
              k: "text", code: "models/\n└── rain-xgb/\n    ├── 1.0.0/\n    │   ├── model.onnx\n    │   ├── card.json          # version, data, split, epochs, metrics, counts\n    │   └── config.yaml        # exact config used\n    └── 1.1.0/\n        └── …" },
            { t: T("Track experiments locally with MLflow (optional).", "Registra experimentos en local con MLflow (opcional)."),
              k: "py", code: "import mlflow\n\nwith mlflow.start_run(run_name=\"xgb-p99\"):\n    mlflow.log_params(cfg[\"model\"][\"params\"])\n    mlflow.log_metrics({\"val_csi\": s.csi, \"val_pod\": s.pod, \"val_far\": s.far})" },
            { t: T("Describe the dependency rule in the README.", "Describe la regla de dependencias en el README."),
              k: "text", code: "cli → pipeline stages → (data, features, models, evaluation, registry)\nmodels never import data; evaluation never imports models;\nonly registry writes to models/." }
          ],
          tip: T("If deleting the whole data/ and models/ folders and running `ewai download && ewai train && ewai export` does not rebuild the same card, the pipeline is not reproducible yet.", "Si al borrar data/ y models/ y ejecutar `ewai download && ewai train && ewai export` no se reconstruye la misma ficha, el pipeline aún no es reproducible."),
          quiz: { q: T("Why must ModelManager never overwrite an existing version?", "¿Por qué ModelManager nunca debe sobrescribir una versión existente?"),
            a: [T("To save disk space", "Para ahorrar disco"), T("Because a delivered model and its card must stay exactly as reported", "Porque un modelo entregado y su ficha deben quedar exactamente como se reportaron"), T("Because ONNX files cannot be copied", "Porque los ONNX no se pueden copiar")], ok: 1,
            why: T("Someone may be using version 1.0.0. Changing it silently breaks their trust and their results.", "Alguien puede estar usando la 1.0.0. Cambiarla en silencio rompe su confianza y sus resultados.") }
        }
      }
    },

    /* ───────────────────────── 7. LIBRARIES ───────────────────────── */
    {
      id: "libs", icon: "stack", viz: "libs",
      title: T("Libraries to use", "Librerías a usar"),
      sub: T("The right tool for each stage, added only when you need it.", "La herramienta adecuada para cada etapa, añadida solo cuando la necesitas."),
      levels: {
        basic: {
          goal: T("Load, inspect and plot a weather time series with NumPy, pandas and Matplotlib.", "Cargar, inspeccionar y graficar una serie meteorológica con NumPy, pandas y Matplotlib."),
          learn: T(
            "NumPy gives fast arrays and maths. pandas gives tables with a date index: resampling, rolling windows and group-by in one line. Matplotlib draws the charts you will use to check that labels make sense: always look at your extremes before training anything.",
            "NumPy da arrays y matemática rápidos. pandas da tablas con índice de fechas: remuestreo, ventanas móviles y agrupaciones en una línea. Matplotlib dibuja los gráficos con que comprobarás que las etiquetas tienen sentido: mira siempre tus extremos antes de entrenar nada."
          ),
          steps: [
            { t: T("Add the libraries.", "Añade las librerías."), k: "sh", code: "uv add numpy pandas matplotlib" },
            { t: T("Plot the series and the extreme days.", "Grafica la serie y los días extremos."),
              k: "notebooks/01_look.py", code: "import matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.read_csv(\"data/raw/daily.csv\", parse_dates=[\"date\"], index_col=\"date\")\nthr = df[\"precipitation_sum\"].quantile(0.99)\nax = df[\"precipitation_sum\"].plot(figsize=(12, 4), lw=0.6, color=\"#0f8fa0\")\nextremes = df[df[\"precipitation_sum\"] > thr]\nax.scatter(extremes.index, extremes[\"precipitation_sum\"], color=\"#d93a24\", s=12, zorder=3)\nax.axhline(thr, ls=\"--\", color=\"#d93a24\")\nax.set_ylabel(\"mm / day\")\nplt.tight_layout()\nplt.savefig(\"notebooks/extremes.png\", dpi=150)" },
            { t: T("Run it.", "Ejecútalo."), k: "sh", code: "uv run python notebooks/01_look.py" }
          ],
          tip: T("df.describe() and df.isna().sum() are the first two lines of every data exploration.", "df.describe() y df.isna().sum() son las dos primeras líneas de toda exploración de datos."),
          quiz: { q: T("Which library gives you tables with a date index and rolling windows?", "¿Qué librería te da tablas con índice de fechas y ventanas móviles?"),
            a: [T("Matplotlib", "Matplotlib"), T("pandas", "pandas"), T("requests", "requests")], ok: 1,
            why: T("pandas: df.rolling(7).mean(), df.resample(\"MS\").sum(), df.groupby(df.index.month).", "pandas: df.rolling(7).mean(), df.resample(\"MS\").sum(), df.groupby(df.index.month).") }
        },
        intermediate: {
          goal: T("Access web APIs, open gridded climate files and train classic models.", "Acceder a APIs web, abrir archivos climáticos en malla y entrenar modelos clásicos."),
          learn: T(
            "requests calls web APIs such as Open-Meteo. xarray is “pandas for N-dimensional data”: it opens NetCDF files from ERA5 with named dimensions (time, latitude, longitude) so you select by coordinates instead of indexes. scikit-learn brings Random Forest, metrics and calibration tools. pyarrow lets pandas read and write Parquet, which is much smaller and faster than CSV.",
            "requests llama a APIs web como Open-Meteo. xarray es “pandas para datos N-dimensionales”: abre archivos NetCDF de ERA5 con dimensiones con nombre (time, latitude, longitude), así seleccionas por coordenadas y no por índices. scikit-learn aporta Random Forest, métricas y herramientas de calibración. pyarrow permite a pandas leer y escribir Parquet, mucho más pequeño y rápido que CSV."
          ),
          steps: [
            { t: T("Add them.", "Añádelas."), k: "sh", code: "uv add requests xarray netcdf4 scikit-learn pyarrow pyyaml" },
            { t: T("Open a gridded file and cut a region.", "Abre un archivo en malla y recorta una región."),
              k: "py", code: "import xarray as xr\n\nds = xr.open_dataset(\"data/raw/era5_iberia_2023.nc\")\nprint(ds)                                    # dimensions, variables, units\nmadrid = ds[\"tp\"].sel(latitude=40.42, longitude=-3.70, method=\"nearest\")\ndaily_mm = madrid.resample(valid_time=\"1D\").sum() * 1000   # m → mm" }
          ],
          tip: T("ERA5 files from the new Climate Data Store name the time dimension valid_time. Always print(ds) before writing code.", "Los archivos ERA5 del nuevo Climate Data Store llaman valid_time a la dimensión temporal. Haz siempre print(ds) antes de escribir código."),
          quiz: { q: T("What is xarray best at?", "¿En qué destaca xarray?"),
            a: [T("Labelled multi-dimensional arrays such as time × latitude × longitude", "Arrays multidimensionales con etiquetas como tiempo × latitud × longitud"), T("Web pages", "Páginas web"), T("Version control", "Control de versiones")], ok: 0,
            why: T("You select ds.sel(latitude=…, longitude=…) by coordinates, keeping units and metadata.", "Seleccionas ds.sel(latitude=…, longitude=…) por coordenadas, conservando unidades y metadatos.") }
        },
        advanced: {
          goal: T("Add the modelling stack: XGBoost for points and a deep-learning framework for maps.", "Añadir la pila de modelado: XGBoost para puntos y un framework de deep learning para mapas."),
          learn: T(
            "XGBoost is gradient-boosted trees: usually the strongest option on tabular data, with early stopping and scale_pos_weight for imbalance. For the U-Net choose one framework: PyTorch (most common in research, exports to .onnx with torch.onnx) or TensorFlow/Keras (saves .h5 or the newer .keras format). The brief accepts .onnx or .h5; ONNX is the more portable choice.",
            "XGBoost son árboles con gradient boosting: suele ser la opción más fuerte en datos tabulares, con parada temprana y scale_pos_weight para el desbalance. Para la U-Net elige un framework: PyTorch (el más común en investigación, exporta a .onnx con torch.onnx) o TensorFlow/Keras (guarda .h5 o el formato nuevo .keras). El encargo acepta .onnx o .h5; ONNX es la opción más portable."
          ),
          steps: [
            { t: T("Tabular models in the main dependencies, deep learning in its own group.", "Modelos tabulares en las dependencias principales, deep learning en su propio grupo."),
              k: "sh", code: "uv add xgboost\nuv add --group dl torch\n# Keras instead: uv add --group dl tensorflow" },
            { t: T("Check versions.", "Comprueba versiones."),
              k: "sh", code: "uv run python -c \"import xgboost, sklearn; print(xgboost.__version__, sklearn.__version__)\"" }
          ],
          tip: T("Pick one deep-learning framework for the whole team. Two frameworks double the install problems and halve the shared knowledge.", "Elige un solo framework de deep learning para todo el equipo. Dos frameworks duplican los problemas de instalación y reducen a la mitad el conocimiento compartido."),
          quiz: { q: T("Which XGBoost parameter compensates for having far fewer extreme days?", "¿Qué parámetro de XGBoost compensa tener muchos menos días extremos?"),
            a: [T("max_depth", "max_depth"), T("scale_pos_weight", "scale_pos_weight"), T("n_jobs", "n_jobs")], ok: 1,
            why: T("Set it to (# normal days) / (# extreme days) so each extreme weighs more in the loss.", "Ponlo en (nº días normales) / (nº días extremos) para que cada extremo pese más en la pérdida.") }
        },
        expert: {
          goal: T("Add the delivery and scale stack: ONNX tooling, data at scale and validated model cards.", "Añadir la pila de entrega y escala: herramientas ONNX, datos a gran escala y fichas validadas."),
          learn: T(
            "onnx defines the file format and checks it; onnxruntime runs the model fast from Python, C#, Java or JavaScript without the training framework. skl2onnx converts scikit-learn models and onnxmltools converts XGBoost. dask and zarr let xarray work with data larger than RAM in chunks. pydantic validates the model card so a missing field is an error, not a surprise.",
            "onnx define el formato del archivo y lo valida; onnxruntime ejecuta el modelo rápido desde Python, C#, Java o JavaScript sin el framework de entrenamiento. skl2onnx convierte modelos de scikit-learn y onnxmltools convierte XGBoost. dask y zarr permiten a xarray trabajar con datos mayores que la RAM por trozos. pydantic valida la ficha del modelo para que un campo ausente sea un error y no una sorpresa."
          ),
          steps: [
            { t: T("Add them.", "Añádelas."), k: "sh", code: "uv add onnx onnxruntime skl2onnx onnxmltools pydantic\nuv add dask zarr" },
            { t: T("Open many files lazily in chunks.", "Abre muchos archivos de forma perezosa por trozos."),
              k: "py", code: "import xarray as xr\n\nds = xr.open_mfdataset(\"data/raw/era5_*.nc\", chunks={\"valid_time\": 365})\nds.to_zarr(\"data/processed/era5.zarr\", mode=\"w\")   # fast, chunked, cloud-friendly" }
          ],
          tip: T("Keep the ONNX opset and onnxruntime version in the model card: whoever runs the model needs a compatible runtime.", "Guarda en la ficha el opset ONNX y la versión de onnxruntime: quien ejecute el modelo necesita un runtime compatible."),
          quiz: { q: T("Why deliver .onnx and test it with onnxruntime?", "¿Por qué entregar .onnx y probarlo con onnxruntime?"),
            a: [T("It runs the model in many languages and platforms without the training library", "Ejecuta el modelo en muchos lenguajes y plataformas sin la librería de entrenamiento"), T("ONNX makes the model more accurate", "ONNX hace el modelo más preciso"), T("It is required by GitHub", "Lo exige GitHub")], ok: 0,
            why: T("The consumer (a warning service, a web app) should not have to install PyTorch or XGBoost.", "El consumidor (un servicio de avisos, una web) no debería tener que instalar PyTorch o XGBoost.") }
        }
      }
    },

    /* ───────────────────────── 8. DATA ───────────────────────── */
    {
      id: "data", icon: "db", viz: "data",
      title: T("Options to get data", "Opciones para obtener datos"),
      sub: T("Free APIs, reanalysis grids, station networks and catalogues of real events.", "APIs gratuitas, mallas de reanálisis, redes de estaciones y catálogos de eventos reales."),
      levels: {
        basic: {
          goal: T("Download 30+ years of daily weather for a city with the Open-Meteo Historical API (no key needed).", "Descargar 30+ años de tiempo diario de una ciudad con la API histórica de Open-Meteo (sin clave)."),
          learn: T(
            "Open-Meteo offers a free historical API for non-commercial use, built mainly on the ERA5 reanalysis (from 1940) at about 9–25 km resolution. You send latitude, longitude, dates and variables; it returns JSON. Its geocoding API turns a city name into coordinates. Data is licensed CC BY 4.0: cite the source.",
            "Open-Meteo ofrece una API histórica gratuita para uso no comercial, basada sobre todo en el reanálisis ERA5 (desde 1940) con unos 9–25 km de resolución. Envías latitud, longitud, fechas y variables; devuelve JSON. Su API de geocodificación convierte el nombre de una ciudad en coordenadas. Los datos tienen licencia CC BY 4.0: cita la fuente."
          ),
          steps: [
            { t: T("Write the downloader.", "Escribe el descargador."),
              k: "src/{{PKG}}/data/download.py", code: "from pathlib import Path\n\nimport pandas as pd\nimport requests\n\nGEO = \"https://geocoding-api.open-meteo.com/v1/search\"\nARCHIVE = \"https://archive-api.open-meteo.com/v1/archive\"\nDAILY = [\"temperature_2m_max\", \"precipitation_sum\", \"wind_gusts_10m_max\"]\n\n\ndef find_city(name: str) -> dict:\n    r = requests.get(GEO, params={\"name\": name, \"count\": 1}, timeout=30)\n    r.raise_for_status()\n    return r.json()[\"results\"][0]          # latitude, longitude, timezone…\n\n\ndef download_daily(lat: float, lon: float, start: str, end: str) -> pd.DataFrame:\n    params = {\"latitude\": lat, \"longitude\": lon, \"start_date\": start, \"end_date\": end,\n              \"daily\": \",\".join(DAILY), \"timezone\": \"auto\"}\n    r = requests.get(ARCHIVE, params=params, timeout=120)\n    r.raise_for_status()\n    df = pd.DataFrame(r.json()[\"daily\"])\n    df[\"time\"] = pd.to_datetime(df[\"time\"])\n    return df.set_index(\"time\").rename_axis(\"date\")\n\n\nif __name__ == \"__main__\":\n    city = find_city(\"Madrid\")\n    df = download_daily(city[\"latitude\"], city[\"longitude\"], \"1991-01-01\", \"2024-12-31\")\n    Path(\"data/raw\").mkdir(parents=True, exist_ok=True)\n    df.to_csv(\"data/raw/daily.csv\")\n    print(df.shape, df.isna().sum().to_dict())" },
            { t: T("Run it and commit the code (not the data).", "Ejecútalo y sube el código (no los datos)."),
              k: "sh", code: 'uv run python -m {{PKG}}.data.download\ngit add src/{{PKG}}/data/download.py\ngit commit -m "feat(data): download daily history from Open-Meteo"' }
          ],
          tip: T("Free APIs have request limits. Download once, save to data/raw, and work from the file.", "Las APIs gratuitas tienen límites de peticiones. Descarga una vez, guarda en data/raw y trabaja desde el archivo."),
          quiz: { q: T("Why save the API response in data/raw instead of calling the API in every run?", "¿Por qué guardar la respuesta en data/raw en vez de llamar a la API en cada ejecución?"),
            a: [T("Fewer requests, faster runs and an exact copy of what the model saw", "Menos peticiones, ejecuciones más rápidas y una copia exacta de lo que vio el modelo"), T("Because the API deletes data", "Porque la API borra datos"), T("It is required by Python", "Lo exige Python")], ok: 0,
            why: T("Raw data is your evidence. Never edit it; derive everything else from it.", "Los datos crudos son tu evidencia. Nunca los edites; deriva todo lo demás de ellos.") }
        },
        intermediate: {
          goal: T("Know the main data sources and download gridded ERA5 from the Copernicus Climate Data Store.", "Conocer las fuentes principales y descargar ERA5 en malla desde el Copernicus Climate Data Store."),
          learn: T(
            "Reanalysis (ERA5) combines models and observations into complete grids: perfect for a U-Net, but it smooths local extremes. Stations (NOAA GHCN-Daily, Meteostat, national met services) measure real values at a point but have gaps. NASA POWER gives daily gridded data without a key. The chart compares their time coverage. ERA5 needs a free Copernicus account and a personal access token.",
            "El reanálisis (ERA5) combina modelos y observaciones en mallas completas: perfecto para una U-Net, pero suaviza los extremos locales. Las estaciones (NOAA GHCN-Daily, Meteostat, servicios meteorológicos nacionales) miden valores reales en un punto pero tienen huecos. NASA POWER da datos diarios en malla sin clave. El gráfico compara su cobertura temporal. ERA5 requiere una cuenta gratuita de Copernicus y un token personal."
          ),
          steps: [
            { t: T("Install the client and set the key in .env (CDSAPI_URL and CDSAPI_KEY), or in ~/.cdsapirc. Accept the dataset licence once on the website.", "Instala el cliente y pon la clave en .env (CDSAPI_URL y CDSAPI_KEY) o en ~/.cdsapirc. Acepta la licencia del dataset una vez en la web."),
              k: "sh", code: "uv add cdsapi" },
            { t: T("Request a region (north, west, south, east) and the variables you need.", "Pide una región (norte, oeste, sur, este) y las variables que necesitas."),
              k: "src/{{PKG}}/data/era5.py", code: "import cdsapi\nfrom dotenv import load_dotenv\n\nload_dotenv()                      # provides CDSAPI_URL / CDSAPI_KEY\nclient = cdsapi.Client()\nclient.retrieve(\n    \"reanalysis-era5-single-levels\",\n    {\n        \"product_type\": [\"reanalysis\"],\n        \"variable\": [\"2m_temperature\", \"total_precipitation\", \"10m_wind_gust_since_previous_post_processing\"],\n        \"year\": [\"2023\"],\n        \"month\": [f\"{m:02d}\" for m in range(1, 13)],\n        \"day\": [f\"{d:02d}\" for d in range(1, 32)],\n        \"time\": [f\"{h:02d}:00\" for h in range(24)],\n        \"area\": [44, -10, 35, 5],      # N, W, S, E  (Iberian Peninsula)\n        \"data_format\": \"netcdf\",\n    },\n    \"data/raw/era5_iberia_2023.nc\",\n)" }
          ],
          tip: T("Big requests wait in a queue. Ask year by year and loop: smaller jobs start sooner and fail less.", "Las peticiones grandes esperan en cola. Pide año a año en un bucle: los trabajos pequeños empiezan antes y fallan menos."),
          quiz: { q: T("Which source fits a U-Net that needs complete maps without gaps?", "¿Qué fuente encaja con una U-Net que necesita mapas completos sin huecos?"),
            a: [T("A single weather station", "Una sola estación meteorológica"), T("ERA5 reanalysis grids", "Mallas del reanálisis ERA5"), T("A news archive", "Un archivo de noticias")], ok: 1,
            why: T("Reanalysis fills every cell at every time step. Stations are points with gaps.", "El reanálisis rellena cada celda en cada paso de tiempo. Las estaciones son puntos con huecos.") }
        },
        advanced: {
          goal: T("Build the labelled historical base by crossing physical thresholds with catalogues of real events.", "Construir la base histórica etiquetada cruzando umbrales físicos con catálogos de eventos reales."),
          learn: T(
            "This is the first task of the brief. Threshold labels say “the numbers were extreme”; catalogues say “something happened”. EM-DAT records disasters worldwide (free for non-commercial use after registration); the NOAA Storm Events Database covers the USA since 1950; IBTrACS gathers tropical cyclone tracks; the European Severe Weather Database (ESWD) collects reports of heavy rain, hail, gusts and tornadoes; national met services publish archives of warnings. Agreement between both is a strong label; disagreement is worth inspecting.",
            "Es la primera tarea del encargo. Las etiquetas por umbral dicen “los números fueron extremos”; los catálogos dicen “pasó algo”. EM-DAT registra desastres de todo el mundo (gratis para uso no comercial con registro); la base NOAA Storm Events cubre EE. UU. desde 1950; IBTrACS reúne trayectorias de ciclones tropicales; la European Severe Weather Database (ESWD) recoge informes de lluvia intensa, granizo, rachas y tornados; los servicios meteorológicos nacionales publican archivos de avisos. El acuerdo entre ambos es una etiqueta fuerte; el desacuerdo merece revisión."
          ),
          steps: [
            { t: T("Combine both kinds of evidence into one labelled table.", "Combina ambas evidencias en una tabla etiquetada."),
              k: "src/{{PKG}}/data/build_base.py", code: "import pandas as pd\n\nfrom .labels import label_extremes\n\n\ndef build_base(df: pd.DataFrame, catalogue: pd.DataFrame) -> pd.DataFrame:\n    \"\"\"df: daily weather. catalogue: one row per reported event with a 'date' column.\"\"\"\n    out = df.copy()\n    out[\"by_threshold\"] = label_extremes(out, \"precipitation_sum\", q=0.99)\n    reported = set(pd.to_datetime(catalogue[\"date\"]).dt.normalize())\n    out[\"by_catalogue\"] = out.index.normalize().isin(reported)\n    out[\"extreme\"] = out[\"by_threshold\"] | out[\"by_catalogue\"]\n    out[\"label_source\"] = (out[\"by_threshold\"].map({True: \"T\", False: \"\"})\n                           + out[\"by_catalogue\"].map({True: \"C\", False: \"\"}))\n    return out" },
            { t: T("Review disagreements by hand, then save the base.", "Revisa a mano los desacuerdos y guarda la base."),
              k: "py", code: "base = build_base(df, catalogue)\nprint(base[\"label_source\"].value_counts())\nprint(base[base[\"label_source\"] == \"C\"].head(20))   # reported but not extreme in data\nbase.to_parquet(\"data/processed/labelled_base.parquet\")" }
          ],
          tip: T("Write a data card next to the base: sources, period, label rule, counts of each label source and known gaps.", "Escribe una ficha de datos junto a la base: fuentes, periodo, regla de etiquetas, conteo por origen de etiqueta y huecos conocidos."),
          quiz: { q: T("A catalogue reports a flash flood but the gridded data shows normal rain. Most likely reason?", "Un catálogo reporta una crecida súbita pero la malla muestra lluvia normal. ¿Razón más probable?"),
            a: [T("The catalogue is always wrong", "El catálogo siempre está mal"), T("A small, intense storm that a 25 km grid smoothed out", "Una tormenta pequeña e intensa que una malla de 25 km suavizó"), T("Floods never involve rain", "Las crecidas nunca implican lluvia")], ok: 1,
            why: T("Convective storms can be a few kilometres wide. Reanalysis underestimates such local extremes.", "Las tormentas convectivas pueden medir pocos kilómetros. El reanálisis subestima esos extremos locales.") }
        },
        expert: {
          goal: T("Guarantee data quality: units, time zones, gaps, homogeneity, formats and licences.", "Garantizar la calidad de los datos: unidades, husos horarios, huecos, homogeneidad, formatos y licencias."),
          learn: T(
            "ERA5 stores temperature in kelvin and precipitation in metres; mixing units silently ruins thresholds. A “day” in UTC is not the local day, and daily rain totals change with it. Stations move, change instruments or stop: check for breaks before trusting a trend. Store tables as Parquet and grids as NetCDF or Zarr. Keep a data card and respect each licence (Open-Meteo and Copernicus require attribution).",
            "ERA5 guarda la temperatura en kelvin y la precipitación en metros; mezclar unidades arruina los umbrales en silencio. Un “día” en UTC no es el día local, y los totales diarios de lluvia cambian con él. Las estaciones se mueven, cambian de instrumento o se detienen: revisa rupturas antes de fiarte de una tendencia. Guarda tablas en Parquet y mallas en NetCDF o Zarr. Mantén una ficha de datos y respeta cada licencia (Open-Meteo y Copernicus exigen atribución)."
          ),
          steps: [
            { t: T("Convert units explicitly and record them.", "Convierte unidades de forma explícita y regístralas."),
              k: "py", code: "ds[\"t2m\"] = (ds[\"t2m\"] - 273.15).assign_attrs(units=\"degC\")   # K → °C\nds[\"tp\"] = (ds[\"tp\"] * 1000).assign_attrs(units=\"mm\")           # m → mm" },
            { t: T("Quality checks that fail loudly.", "Controles de calidad que fallan de forma visible."),
              k: "src/{{PKG}}/data/checks.py", code: "import pandas as pd\n\n\ndef check_daily(df: pd.DataFrame) -> None:\n    full = pd.date_range(df.index.min(), df.index.max(), freq=\"D\")\n    missing = full.difference(df.index)\n    assert len(missing) / len(full) < 0.01, f\"{len(missing)} missing days\"\n    assert (df[\"precipitation_sum\"] >= 0).all(), \"negative rain\"\n    assert df[\"temperature_2m_max\"].between(-60, 60).all(), \"impossible temperature\"\n    assert df.index.is_monotonic_increasing and df.index.is_unique" },
            { t: T("Data card template.", "Plantilla de ficha de datos."),
              k: "data/DATA_CARD.md", code: "# Labelled base v1\n- Sources: Open-Meteo Historical API (ERA5), CC BY 4.0; ESWD reports\n- Location / region: …   Period: 1991-01-01 → 2024-12-31 (local days)\n- Units: °C, mm/day, km/h\n- Label rule: monthly local p99 of precipitation, thresholds from 1991-2014\n- Extreme days: train … / val … / test …\n- Known issues: reanalysis underestimates convective extremes" }
          ],
          tip: T("Plot the yearly maximum of each variable. Sudden jumps usually mean a station or unit change, not climate.", "Grafica el máximo anual de cada variable. Saltos bruscos suelen indicar un cambio de estación o unidad, no de clima."),
          quiz: { q: T("ERA5 2 m temperature shows values around 300. What happened?", "La temperatura a 2 m de ERA5 muestra valores cerca de 300. ¿Qué pasó?"),
            a: [T("A record heatwave", "Una ola de calor récord"), T("It is in kelvin: subtract 273.15", "Está en kelvin: resta 273,15"), T("The file is corrupt", "El archivo está corrupto")], ok: 1,
            why: T("300 K ≈ 27 °C. Always read the units attribute.", "300 K ≈ 27 °C. Lee siempre el atributo units.") }
        }
      }
    },

    /* ───────────────────────── 9. TRAINING ───────────────────────── */
    {
      id: "train", icon: "chart", viz: "train",
      title: T("Train with a strict split", "Entrena con separación rígida"),
      sub: T("Train, validation and test as separate blocks of time. The test set is opened once.", "Entrenamiento, validación y prueba como bloques de tiempo separados. El test se abre una vez."),
      levels: {
        basic: {
          goal: T("Split the data into training, validation and test blocks by time.", "Separar los datos en bloques de entrenamiento, validación y prueba por tiempo."),
          learn: T(
            "Training data teaches the model. Validation data is used to choose settings (hyperparameters, threshold, number of epochs). Test data is the final exam: you look at it once, at the end. Weather today looks like weather yesterday, so a random shuffle puts near-copies of test days into training and inflates the scores. Split by blocks of years instead.",
            "Los datos de entrenamiento enseñan al modelo. Los de validación sirven para elegir ajustes (hiperparámetros, umbral, número de épocas). Los de prueba son el examen final: se miran una vez, al final. El tiempo de hoy se parece al de ayer, así que mezclar al azar mete casi copias de días de test en entrenamiento e infla las métricas. Separa por bloques de años."
          ),
          steps: [
            { t: T("Write the split function.", "Escribe la función de separación."),
              k: "src/{{PKG}}/data/split.py", code: "import pandas as pd\n\n\ndef temporal_split(df: pd.DataFrame, train_end: str = \"2014\", val_end: str = \"2019\"):\n    \"\"\"Rigid split by time blocks: train < val < test. Never shuffle days.\"\"\"\n    train = df.loc[:train_end]\n    val = df.loc[str(int(train_end) + 1):val_end]\n    test = df.loc[str(int(val_end) + 1):]\n    return train, val, test" },
            { t: T("Check the sizes and how many extremes each block has.", "Comprueba los tamaños y cuántos extremos tiene cada bloque."),
              k: "py", code: "train, val, test = temporal_split(base)\nfor name, part in [(\"train\", train), (\"val\", val), (\"test\", test)]:\n    print(name, part.index.min().date(), part.index.max().date(),\n          len(part), int(part[\"extreme\"].sum()))" }
          ],
          tip: T("If a block has fewer than about 20 extreme days, its metrics will be very noisy. Use longer periods or a more frequent event.", "Si un bloque tiene menos de unos 20 días extremos, sus métricas serán muy ruidosas. Usa periodos más largos o un evento más frecuente."),
          quiz: { q: T("What is the validation set for?", "¿Para qué sirve el conjunto de validación?"),
            a: [T("Choosing hyperparameters and the decision threshold", "Elegir hiperparámetros y el umbral de decisión"), T("Reporting the final score", "Reportar la métrica final"), T("Nothing, it is optional", "Nada, es opcional")], ok: 0,
            why: T("If you tune on test, test stops being an honest exam.", "Si ajustas con test, test deja de ser un examen honesto.") }
        },
        intermediate: {
          goal: T("Build leak-free features, beat a baseline and train a Random Forest.", "Construir variables sin fuga, superar una referencia y entrenar un Random Forest."),
          learn: T(
            "Features describe the previous days: lags (yesterday, two days ago), 7-day means and the season (sine and cosine of the day of year). Everything is shifted by at least one day so the model predicts tomorrow from the past. class_weight=\"balanced\" makes each extreme day count as much as many normal days.",
            "Las variables describen los días previos: retardos (ayer, anteayer), medias de 7 días y la estación (seno y coseno del día del año). Todo se desplaza al menos un día para que el modelo prediga mañana a partir del pasado. class_weight=\"balanced\" hace que cada día extremo pese tanto como muchos días normales."
          ),
          steps: [
            { t: T("Features.", "Variables."),
              k: "src/{{PKG}}/features.py", code: "import numpy as np\nimport pandas as pd\n\nVARS = [\"temperature_2m_max\", \"precipitation_sum\", \"wind_gusts_10m_max\"]\n\n\ndef make_features(df: pd.DataFrame) -> pd.DataFrame:\n    \"\"\"Only information from PREVIOUS days (shift >= 1): no peeking at today.\"\"\"\n    X = pd.DataFrame(index=df.index)\n    for col in VARS:\n        for lag in (1, 2, 3):\n            X[f\"{col}_lag{lag}\"] = df[col].shift(lag)\n        X[f\"{col}_mean7\"] = df[col].shift(1).rolling(7).mean()\n    doy = df.index.day_of_year\n    X[\"doy_sin\"] = np.sin(2 * np.pi * doy / 365.25)\n    X[\"doy_cos\"] = np.cos(2 * np.pi * doy / 365.25)\n    return X" },
            { t: T("Train the Random Forest and compare it with persistence.", "Entrena el Random Forest y compáralo con persistencia."),
              k: "src/{{PKG}}/models/tabular.py", code: "from sklearn.ensemble import RandomForestClassifier\n\nfrom ..evaluation.metrics import event_scores\nfrom ..features import make_features\n\nX, y = make_features(base), base[\"extreme\"].astype(int)\nok = X.notna().all(axis=1)\nX, y = X[ok], y[ok]\nXtr, ytr = X.loc[:\"2014\"], y.loc[:\"2014\"]\nXva, yva = X.loc[\"2015\":\"2019\"], y.loc[\"2015\":\"2019\"]\n\nrf = RandomForestClassifier(n_estimators=300, class_weight=\"balanced\",\n                            min_samples_leaf=5, random_state=42, n_jobs=-1)\nrf.fit(Xtr, ytr)\nprint(\"RF         \", event_scores(yva, rf.predict_proba(Xva)[:, 1] >= 0.5))\nprint(\"persistence\", event_scores(yva, yva.shift(1, fill_value=0)))" }
          ],
          tip: T("Keep the list of feature columns in the model card. Whoever uses the model must build exactly the same inputs in the same order.", "Guarda la lista de columnas de entrada en la ficha. Quien use el modelo debe construir exactamente las mismas entradas en el mismo orden."),
          quiz: { q: T("Why `.shift(1)` before `.rolling(7).mean()`?", "¿Por qué `.shift(1)` antes de `.rolling(7).mean()`?"),
            a: [T("So the 7-day mean uses only past days, not the day being predicted", "Para que la media de 7 días use solo días pasados, no el día que se predice"), T("It makes the code faster", "Hace el código más rápido"), T("pandas requires it", "pandas lo exige")], ok: 0,
            why: T("Without the shift, the mean includes the target day: a hidden leak.", "Sin el shift, la media incluye el día objetivo: una fuga oculta.") }
        },
        advanced: {
          goal: T("Train XGBoost with early stopping and choose the decision threshold on validation.", "Entrenar XGBoost con parada temprana y elegir el umbral de decisión en validación."),
          learn: T(
            "Gradient boosting adds trees one by one; early stopping halts when the validation score stops improving, which prevents overfitting. aucpr (area under the precision–recall curve) is a good guide for rare events. The model outputs a probability; the threshold that turns it into a warning is chosen on validation, maximising CSI or minimising the agreed cost. Train on NumPy arrays (to_numpy) so the model converts cleanly to ONNX later.",
            "El gradient boosting añade árboles uno a uno; la parada temprana se detiene cuando la métrica de validación deja de mejorar, lo que evita el sobreajuste. aucpr (área bajo la curva precisión–exhaustividad) es buena guía para eventos raros. El modelo da una probabilidad; el umbral que la convierte en aviso se elige en validación, maximizando el CSI o minimizando el coste acordado. Entrena con arrays NumPy (to_numpy) para que el modelo se convierta sin problemas a ONNX."
          ),
          steps: [
            { t: T("Train.", "Entrena."),
              k: "py", code: "import numpy as np\nimport xgboost as xgb\n\nspw = (ytr == 0).sum() / max((ytr == 1).sum(), 1)       # imbalance ratio\nmodel = xgb.XGBClassifier(\n    n_estimators=2000, learning_rate=0.03, max_depth=4,\n    subsample=0.8, colsample_bytree=0.8, scale_pos_weight=spw,\n    eval_metric=\"aucpr\", early_stopping_rounds=100, random_state=42,\n)\nmodel.fit(Xtr.to_numpy(), ytr, eval_set=[(Xva.to_numpy(), yva)], verbose=False)\nprint(\"best iteration:\", model.best_iteration)" },
            { t: T("Choose the threshold on validation only.", "Elige el umbral solo en validación."),
              k: "py", code: "p_val = model.predict_proba(Xva.to_numpy())[:, 1]\nthresholds = np.arange(0.05, 0.96, 0.05)\nbest_t = max(thresholds, key=lambda t: np.nan_to_num(event_scores(yva, p_val >= t).csi))\nprint(\"threshold:\", round(best_t, 2), event_scores(yva, p_val >= best_t))" }
          ],
          tip: T("Record best_iteration as the number of “epochs” of the boosted model in the card, and the chosen threshold next to it.", "Registra best_iteration como las “épocas” del modelo boosting en la ficha, y el umbral elegido junto a ella."),
          quiz: { q: T("You tried 50 thresholds on the test set and kept the best. What is wrong?", "Probaste 50 umbrales en test y te quedaste con el mejor. ¿Qué está mal?"),
            a: [T("Nothing, more tries are better", "Nada, más intentos es mejor"), T("Test became a tuning set: the reported score is optimistic", "Test se convirtió en un conjunto de ajuste: la métrica reportada es optimista"), T("Thresholds only work on training data", "Los umbrales solo sirven en entrenamiento")], ok: 1,
            why: T("Choose on validation, then apply that single threshold once on test.", "Elige en validación y aplica ese único umbral una vez en test.") }
        },
        expert: {
          goal: T("Train a U-Net on weather maps with a loss built for rare pixels and early stopping by epochs.", "Entrenar una U-Net sobre mapas meteorológicos con una pérdida pensada para píxeles raros y parada temprana por épocas."),
          learn: T(
            "Input: a stack of fields for day t (channels such as temperature, humidity, pressure, wind) with shape C × H × W. Target: a mask of pixels that will be extreme at t+1. Extreme pixels may be under 1%, so plain cross-entropy learns “all normal”: use pos_weight in BCE, Dice or focal loss. Each epoch is one pass over the training days; keep the epoch with the best validation CSI and record the count in the card. Be careful with augmentation: flipping a map north–south creates impossible weather.",
            "Entrada: una pila de campos del día t (canales como temperatura, humedad, presión, viento) con forma C × H × W. Objetivo: una máscara de píxeles que serán extremos en t+1. Los píxeles extremos pueden ser menos del 1%, así que la entropía cruzada simple aprende “todo normal”: usa pos_weight en BCE, Dice o focal loss. Cada época es una pasada por los días de entrenamiento; quédate con la época de mejor CSI en validación y anota el número en la ficha. Cuidado con el aumento de datos: voltear un mapa norte–sur crea un tiempo imposible."
          ),
          steps: [
            { t: T("A compact U-Net (H and W divisible by 4).", "Una U-Net compacta (H y W divisibles entre 4)."),
              k: "src/{{PKG}}/models/unet.py", code: "import torch\nimport torch.nn as nn\n\n\ndef block(cin: int, cout: int) -> nn.Sequential:\n    return nn.Sequential(\n        nn.Conv2d(cin, cout, 3, padding=1), nn.BatchNorm2d(cout), nn.ReLU(inplace=True),\n        nn.Conv2d(cout, cout, 3, padding=1), nn.BatchNorm2d(cout), nn.ReLU(inplace=True),\n    )\n\n\nclass UNet(nn.Module):\n    def __init__(self, c_in: int, base: int = 32):\n        super().__init__()\n        self.pool = nn.MaxPool2d(2)\n        self.e1, self.e2 = block(c_in, base), block(base, base * 2)\n        self.mid = block(base * 2, base * 4)\n        self.u2 = nn.ConvTranspose2d(base * 4, base * 2, 2, stride=2)\n        self.d2 = block(base * 4, base * 2)\n        self.u1 = nn.ConvTranspose2d(base * 2, base, 2, stride=2)\n        self.d1 = block(base * 2, base)\n        self.out = nn.Conv2d(base, 1, 1)                  # one logit per pixel\n\n    def forward(self, x):\n        e1 = self.e1(x)                                   # encoder: detail\n        e2 = self.e2(self.pool(e1))\n        m = self.mid(self.pool(e2))                       # bottleneck: context\n        d2 = self.d2(torch.cat([self.u2(m), e2], dim=1))  # skip connection\n        d1 = self.d1(torch.cat([self.u1(d2), e1], dim=1))\n        return self.out(d1)" },
            { t: T("Training loop with weighted loss and early stopping.", "Bucle de entrenamiento con pérdida ponderada y parada temprana."),
              k: "py", code: "device = \"cuda\" if torch.cuda.is_available() else \"cpu\"\nnet = UNet(c_in=6).to(device)\nopt = torch.optim.AdamW(net.parameters(), lr=1e-3)\nloss_fn = nn.BCEWithLogitsLoss(pos_weight=torch.tensor([50.0], device=device))\nbest, patience, history = -1.0, 0, []\n\nfor epoch in range(1, 101):\n    net.train()\n    for xb, yb in train_loader:                 # xb: B×6×H×W, yb: B×1×H×W\n        opt.zero_grad()\n        loss = loss_fn(net(xb.to(device)), yb.to(device))\n        loss.backward()\n        opt.step()\n    csi = validate_csi(net, val_loader, device)  # uses event_scores on pixels\n    history.append({\"epoch\": epoch, \"val_csi\": csi})\n    if csi > best:\n        best, best_epoch, patience = csi, epoch, 0\n        torch.save(net.state_dict(), \"models/unet_best.pt\")\n    elif (patience := patience + 1) >= 10:\n        break\nprint(f\"best epoch {best_epoch}, val CSI {best:.3f}\")" }
          ],
          tip: T("Normalise each input channel with the mean and standard deviation of the training years only, and store those numbers with the model.", "Normaliza cada canal de entrada con la media y desviación de los años de entrenamiento solamente, y guarda esos números con el modelo."),
          quiz: { q: T("Only 0.5% of pixels are extreme. Why use pos_weight in BCE?", "Solo el 0,5% de los píxeles son extremos. ¿Por qué usar pos_weight en BCE?"),
            a: [T("To make errors on rare extreme pixels count more, so “all normal” is no longer the easy answer", "Para que los errores en píxeles extremos pesen más y “todo normal” deje de ser la respuesta fácil"), T("To train faster", "Para entrenar más rápido"), T("To reduce memory", "Para reducir memoria")], ok: 0,
            why: T("Without weighting, predicting zero everywhere already gives 99.5% pixel accuracy.", "Sin ponderar, predecir cero en todas partes ya da un 99,5% de exactitud por píxel.") }
        }
      }
    },

    /* ───────────────────────── 10. TESTING ───────────────────────── */
    {
      id: "test", icon: "check", viz: "test",
      title: T("Test the results", "Prueba los resultados"),
      sub: T("Detections, misses and false alarms; tests for the code and for the model.", "Detecciones, escapes y falsas alarmas; tests para el código y para el modelo."),
      levels: {
        basic: {
          goal: T("Measure a warning model with detections, misses and false alarms, and their scores.", "Medir un modelo de avisos con detecciones, escapes y falsas alarmas, y sus métricas."),
          learn: T(
            "Count four outcomes: detections (hits), misses (escapes), false alarms and correct negatives. Three scores come from them. POD, probability of detection = hits / (hits + misses): of the real extremes, how many did we catch? FAR, false alarm ratio = false alarms / (hits + false alarms): of our warnings, how many were wrong? CSI, critical success index = hits / (hits + misses + false alarms): one number that ignores the easy correct negatives. Move the threshold in the chart and watch the trade-off.",
            "Cuenta cuatro resultados: detecciones (aciertos), escapes, falsas alarmas y negativos correctos. De ellos salen tres métricas. POD, probabilidad de detección = aciertos / (aciertos + escapes): de los extremos reales, ¿cuántos detectamos? FAR, razón de falsas alarmas = falsas alarmas / (aciertos + falsas alarmas): de nuestros avisos, ¿cuántos fallaron? CSI, índice de éxito crítico = aciertos / (aciertos + escapes + falsas alarmas): un número que ignora los fáciles negativos correctos. Mueve el umbral del gráfico y observa el equilibrio."
          ),
          steps: [
            { t: T("Write the metrics module.", "Escribe el módulo de métricas."),
              k: "src/{{PKG}}/evaluation/metrics.py", code: "from dataclasses import dataclass\n\nimport numpy as np\n\n\n@dataclass(frozen=True)\nclass EventScores:\n    hits: int               # detections: extreme happened and we warned\n    misses: int             # escapes: extreme happened, no warning\n    false_alarms: int       # we warned, nothing happened\n    correct_negatives: int  # quiet day, no warning\n\n    @staticmethod\n    def _ratio(a: int, b: int) -> float:\n        return a / b if b else float(\"nan\")\n\n    @property\n    def pod(self) -> float:  # probability of detection\n        return self._ratio(self.hits, self.hits + self.misses)\n\n    @property\n    def far(self) -> float:  # false alarm ratio\n        return self._ratio(self.false_alarms, self.hits + self.false_alarms)\n\n    @property\n    def csi(self) -> float:  # critical success index\n        return self._ratio(self.hits, self.hits + self.misses + self.false_alarms)\n\n\ndef event_scores(y_true, y_pred) -> EventScores:\n    t = np.asarray(y_true, dtype=bool)\n    p = np.asarray(y_pred, dtype=bool)\n    return EventScores(\n        hits=int((t & p).sum()),\n        misses=int((t & ~p).sum()),\n        false_alarms=int((~t & p).sum()),\n        correct_negatives=int((~t & ~p).sum()),\n    )" }
          ],
          tip: T("A perfect POD is easy: warn every day. That is why you always report POD together with FAR, or use CSI.", "Un POD perfecto es fácil: avisa todos los días. Por eso se reporta siempre POD junto con FAR, o se usa CSI."),
          quiz: { q: T("10 real extremes. The model warned 12 times, 8 of them on real extremes. POD and FAR?", "10 extremos reales. El modelo avisó 12 veces, 8 en extremos reales. ¿POD y FAR?"),
            a: [T("POD 0.8, FAR 0.33", "POD 0,8, FAR 0,33"), T("POD 0.67, FAR 0.2", "POD 0,67, FAR 0,2"), T("POD 1.0, FAR 0", "POD 1,0, FAR 0")], ok: 0,
            why: T("Hits 8, misses 2 → POD 8/10. False alarms 4 → FAR 4/12 ≈ 0.33. CSI = 8/14 ≈ 0.57.", "Aciertos 8, escapes 2 → POD 8/10. Falsas alarmas 4 → FAR 4/12 ≈ 0,33. CSI = 8/14 ≈ 0,57.") }
        },
        intermediate: {
          goal: T("Test your code with pytest: labels, split and metrics must be proven correct.", "Probar tu código con pytest: etiquetas, split y métricas deben demostrarse correctos."),
          learn: T(
            "A wrong metric function makes every model look wrong (or right). Unit tests check small functions with tiny examples you can verify by hand: known counts, an ordered split without overlap, and edge cases such as a period with zero extremes. Run them on every change and in CI.",
            "Una función de métricas equivocada hace que todos los modelos parezcan malos (o buenos). Los tests unitarios comprueban funciones pequeñas con ejemplos diminutos verificables a mano: conteos conocidos, un split ordenado sin solapamiento y casos límite como un periodo sin extremos. Ejecútalos en cada cambio y en la CI."
          ),
          steps: [
            { t: T("Metric tests.", "Tests de métricas."),
              k: "tests/test_metrics.py", code: "import math\n\nfrom {{PKG}}.evaluation.metrics import event_scores\n\n\ndef test_counts_and_scores():\n    s = event_scores([1, 1, 0, 0, 1], [1, 0, 1, 0, 1])\n    assert (s.hits, s.misses, s.false_alarms, s.correct_negatives) == (2, 1, 1, 1)\n    assert s.pod == 2 / 3\n    assert s.far == 1 / 3\n    assert s.csi == 2 / 4\n\n\ndef test_no_events_gives_nan_instead_of_crash():\n    s = event_scores([0, 0, 0], [0, 0, 0])\n    assert math.isnan(s.pod)" },
            { t: T("Data tests: the split and the label rule.", "Tests de datos: el split y la regla de etiquetas."),
              k: "tests/test_data.py", code: "import numpy as np\nimport pandas as pd\n\nfrom {{PKG}}.data.labels import label_extremes\nfrom {{PKG}}.data.split import temporal_split\n\n\ndef make_df():\n    idx = pd.date_range(\"1991-01-01\", \"2024-12-31\", freq=\"D\")\n    rng = np.random.default_rng(0)\n    return pd.DataFrame({\"precipitation_sum\": rng.gamma(0.5, 4, len(idx))}, index=idx)\n\n\ndef test_split_is_ordered_and_disjoint():\n    train, val, test = temporal_split(make_df(), train_end=\"2014\", val_end=\"2019\")\n    assert train.index.max() < val.index.min()\n    assert val.index.max() < test.index.min()\n\n\ndef test_labels_are_rare():\n    y = label_extremes(make_df(), \"precipitation_sum\", q=0.99)\n    assert 0.005 < y.loc[:\"2014\"].mean() < 0.02\n\n\ndef test_min_days_keeps_only_long_runs():\n    idx = pd.date_range(\"2000-01-01\", periods=10, freq=\"D\")\n    df = pd.DataFrame({\"t\": [0, 9, 9, 9, 0, 9, 0, 0, 0, 0]}, index=idx)\n    y = label_extremes(df, \"t\", q=0.5, min_days=3, train_end=\"2000\")\n    assert y.tolist() == [False, True, True, True] + [False] * 6" },
            { t: T("Run the tests.", "Ejecuta los tests."),
              k: "sh", code: 'uv run pytest -q\ngit add tests\ngit commit -m "test: cover metrics, split order and label rule"' }
          ],
          tip: T("When you fix a bug, first write a test that fails because of it. Then fix it. The bug can never come back silently.", "Cuando arregles un error, escribe primero un test que falle por él. Luego arréglalo. El error nunca volverá en silencio."),
          quiz: { q: T("Why test the case with zero extreme events?", "¿Por qué probar el caso con cero eventos extremos?"),
            a: [T("Because POD would divide by zero; the function must return NaN, not crash", "Porque el POD dividiría entre cero; la función debe devolver NaN, no romperse"), T("It is never needed", "Nunca hace falta"), T("To make the tests slower", "Para hacer los tests más lentos")], ok: 0,
            why: T("A test year without extremes is common for rare events. Your pipeline must survive it.", "Un año de test sin extremos es habitual en eventos raros. Tu pipeline debe sobrevivirlo.") }
        },
        advanced: {
          goal: T("Evaluate once on test: overall and extremes-only metrics, baselines and uncertainty.", "Evaluar una vez en test: métricas globales y solo de extremos, referencias e incertidumbre."),
          learn: T(
            "The brief asks for metrics with extreme events reported separately. Report two views: overall (accuracy, AUC-PR, Brier on every test day) and extremes-only (POD, FAR, CSI and the counts of detections, misses and false alarms). Always next to persistence and climatology. With few events, scores are uncertain: a bootstrap over blocks of days gives a confidence interval.",
            "El encargo pide métricas con los eventos extremos por separado. Reporta dos vistas: global (exactitud, AUC-PR, Brier en todos los días de test) y solo extremos (POD, FAR, CSI y los conteos de detecciones, escapes y falsas alarmas). Siempre junto a persistencia y climatología. Con pocos eventos las métricas son inciertas: un bootstrap por bloques de días da un intervalo de confianza."
          ),
          steps: [
            { t: T("Final evaluation on the test years.", "Evaluación final en los años de test."),
              k: "src/{{PKG}}/evaluation/report.py", code: "import numpy as np\nfrom sklearn.metrics import accuracy_score, average_precision_score, brier_score_loss\n\nfrom .metrics import event_scores\n\n\ndef report(y_test, p_test, threshold: float) -> dict:\n    y_test = np.asarray(y_test)\n    warn = p_test >= threshold\n    s = event_scores(y_test, warn)\n    return {\n        \"metrics_all\": {\n            \"accuracy\": float(accuracy_score(y_test, warn)),\n            \"auc_pr\": float(average_precision_score(y_test, p_test)),\n            \"brier\": float(brier_score_loss(y_test, p_test)),\n            \"n_days\": int(len(y_test)),\n        },\n        \"metrics_extremes\": {\"pod\": s.pod, \"far\": s.far, \"csi\": s.csi,\n                             \"n_extreme_days\": int(y_test.sum())},\n        \"counts\": {\"detections\": s.hits, \"misses\": s.misses,\n                   \"false_alarms\": s.false_alarms},\n    }" },
            { t: T("Confidence interval for CSI with a block bootstrap (blocks of 30 days).", "Intervalo de confianza del CSI con bootstrap por bloques (bloques de 30 días)."),
              k: "py", code: "y_test, warn = np.asarray(y_test), p_test >= threshold\nrng = np.random.default_rng(42)\nblocks = np.array_split(np.arange(len(y_test)), len(y_test) // 30)\nscores = []\nfor _ in range(1000):\n    pick = np.concatenate([blocks[i] for i in rng.integers(0, len(blocks), len(blocks))])\n    scores.append(event_scores(y_test[pick], warn[pick]).csi)\nprint(\"CSI 90% CI:\", np.nanpercentile(scores, [5, 95]))" }
          ],
          tip: T("If the model's CSI interval overlaps persistence's, you cannot claim it is better yet.", "Si el intervalo del CSI del modelo se solapa con el de persistencia, aún no puedes afirmar que es mejor."),
          quiz: { q: T("Why report extremes-only metrics separately?", "¿Por qué reportar aparte las métricas solo de extremos?"),
            a: [T("Overall metrics are dominated by easy normal days and hide failures on extremes", "Las métricas globales las dominan los fáciles días normales y ocultan los fallos en extremos"), T("To make the card longer", "Para alargar la ficha"), T("Because extremes are not important", "Porque los extremos no importan")], ok: 0,
            why: T("This is the core of the brief: a model is judged on the extreme, where it matters.", "Es el núcleo del encargo: el modelo se juzga en el extremo, donde importa.") }
        },
        expert: {
          goal: T("Verify like a forecaster: event-based and spatial scores, case studies and regression tests on the exported model.", "Verificar como un predictor: métricas por evento y espaciales, casos de estudio y tests de regresión del modelo exportado."),
          learn: T(
            "A three-day heatwave is one event, not three independent days: event-based scoring counts it as detected if any warning overlaps it. For maps, pixel-exact scores punish a forecast that is right but 20 km off; neighbourhood scores such as the Fractions Skill Score reward being close. Study the worst historical events one by one. Finally, test the delivered artefact: the ONNX model must give the same probabilities as the original, and CI should fail if test CSI falls below the last release.",
            "Una ola de calor de tres días es un evento, no tres días independientes: la puntuación por evento la cuenta detectada si algún aviso la toca. En mapas, las métricas exactas por píxel castigan un pronóstico correcto pero desplazado 20 km; las de vecindad como el Fractions Skill Score premian estar cerca. Estudia uno a uno los peores eventos históricos. Por último, prueba el artefacto entregado: el modelo ONNX debe dar las mismas probabilidades que el original, y la CI debe fallar si el CSI de test baja del de la última versión."
          ),
          steps: [
            { t: T("Event-based detection: group consecutive extreme days.", "Detección por evento: agrupa días extremos consecutivos."),
              k: "py", code: "def event_detection(y_true, warn) -> tuple[int, int]:\n    \"\"\"Returns (events_detected, events_missed). An event = run of consecutive extreme days.\"\"\"\n    y = pd.Series(np.asarray(y_true, bool))\n    w = np.asarray(warn, bool)\n    run_id = (y != y.shift()).cumsum()[y]\n    detected = sum(w[idx].any() for idx in run_id.groupby(run_id).groups.values())\n    return detected, run_id.nunique() - detected" },
            { t: T("Regression test: ONNX must match the original model (trained_model and X_sample are fixtures in tests/conftest.py).", "Test de regresión: ONNX debe coincidir con el modelo original (trained_model y X_sample son fixtures en tests/conftest.py)."),
              k: "tests/test_export.py", code: "import numpy as np\nimport onnxruntime as ort\n\n\ndef test_onnx_matches_native(trained_model, X_sample, tmp_path):\n    path = trained_model.export(tmp_path / \"model.onnx\")\n    sess = ort.InferenceSession(str(path))\n    out = sess.run(None, {sess.get_inputs()[0].name: X_sample.astype(np.float32)})\n    np.testing.assert_allclose(out[1][:, 1], trained_model.predict_proba(X_sample), atol=1e-4)" }
          ],
          tip: T("Write one page per major historical event: the maps, what the model said each day before, and why. Reviewers trust case studies more than averages.", "Escribe una página por cada gran evento histórico: los mapas, qué dijo el modelo los días previos y por qué. Los revisores confían más en los casos de estudio que en los promedios."),
          quiz: { q: T("A U-Net predicts a heavy-rain area correctly in shape but shifted 15 km. Pixel CSI is near zero. What do you add?", "Una U-Net predice bien la forma de una zona de lluvia intensa pero desplazada 15 km. El CSI por píxel es casi cero. ¿Qué añades?"),
            a: [T("A neighbourhood score such as the Fractions Skill Score", "Una métrica de vecindad como el Fractions Skill Score"), T("More epochs until CSI rises", "Más épocas hasta que suba el CSI"), T("Nothing, the model is useless", "Nada, el modelo es inútil")], ok: 0,
            why: T("This “double penalty” (one miss plus one false alarm) is a known problem of pixel scores.", "Esta “doble penalización” (un escape más una falsa alarma) es un problema conocido de las métricas por píxel.") }
        }
      }
    },

    /* ───────────────────────── 11. DELIVERY ───────────────────────── */
    {
      id: "deliver", icon: "box", viz: "deliver",
      title: T("Deliver with ModelManager", "Entrega con ModelManager"),
      sub: T("Exported model plus model card: version, data, epochs, metrics and counts.", "Modelo exportado más su ficha: versión, datos, épocas, métricas y conteos."),
      levels: {
        basic: {
          goal: T("Know exactly what must be delivered and why each field of the model card exists.", "Saber exactamente qué se entrega y por qué existe cada campo de la ficha del modelo."),
          learn: T(
            "A model without its card is a black box nobody can trust. The brief asks for: the exported file (.onnx or .h5), the version, the data used, the epochs, the metrics, with extreme events reported separately, and the counts of detections, misses and false alarms. Add the limitations: where and when the model should not be used.",
            "Un modelo sin su ficha es una caja negra en la que nadie puede confiar. El encargo pide: el archivo exportado (.onnx o .h5), la versión, los datos usados, las épocas, las métricas, con los eventos extremos por separado, y los conteos de detecciones, escapes y falsas alarmas. Añade las limitaciones: dónde y cuándo no debe usarse el modelo."
          ),
          steps: [
            { t: T("Example card (sample values, for illustration).", "Ficha de ejemplo (valores de muestra, solo ilustrativos)."),
              k: "models/rain-xgb/1.0.0/card.json", code: "{\n  \"name\": \"rain-xgb\",\n  \"version\": \"1.0.0\",\n  \"framework\": \"xgboost\",\n  \"file_format\": \"onnx\",\n  \"data\": {\"source\": \"Open-Meteo Historical API (ERA5)\", \"location\": \"Madrid\",\n           \"period\": \"1991-01-01/2024-12-31\",\n           \"label_rule\": \"monthly local p99 precipitation, thresholds 1991-2014\"},\n  \"split\": {\"train\": \"1991-2014\", \"val\": \"2015-2019\", \"test\": \"2020-2024\"},\n  \"epochs\": 412,\n  \"hyperparameters\": {\"max_depth\": 4, \"learning_rate\": 0.03, \"threshold\": 0.35},\n  \"metrics_all\": {\"accuracy\": 0.986, \"auc_pr\": 0.38, \"brier\": 0.011},\n  \"metrics_extremes\": {\"pod\": 0.61, \"far\": 0.48, \"csi\": 0.39, \"n_extreme_days\": 23},\n  \"counts\": {\"detections\": 14, \"misses\": 9, \"false_alarms\": 13},\n  \"limitations\": [\"single location\", \"ERA5 underestimates convective rain\"]\n}" }
          ],
          tip: T("Notice how 98.6% accuracy hides 9 missed extremes. That is why the card shows both views.", "Fíjate cómo el 98,6% de exactitud esconde 9 extremos no detectados. Por eso la ficha muestra ambas vistas."),
          quiz: { q: T("Which field tells a user how often the model misses real extremes?", "¿Qué campo le dice al usuario con qué frecuencia el modelo no detecta extremos reales?"),
            a: [T("metrics_all.accuracy", "metrics_all.accuracy"), T("counts.misses together with metrics_extremes.pod", "counts.misses junto con metrics_extremes.pod"), T("version", "version")], ok: 1,
            why: T("POD = detections / (detections + misses). Accuracy hides misses among normal days.", "POD = detecciones / (detecciones + escapes). La exactitud esconde los escapes entre los días normales.") }
        },
        intermediate: {
          goal: T("Export the trained model to ONNX (or .h5 for Keras) and check it with onnxruntime.", "Exportar el modelo entrenado a ONNX (o .h5 en Keras) y comprobarlo con onnxruntime."),
          learn: T(
            "Each framework has its own converter: skl2onnx for scikit-learn, onnxmltools for XGBoost, torch.onnx for PyTorch. Keras saves .h5 directly (legacy HDF5 format, still readable). After exporting, always load the file with onnxruntime and compare its probabilities with the original model: a conversion can silently change results.",
            "Cada framework tiene su conversor: skl2onnx para scikit-learn, onnxmltools para XGBoost, torch.onnx para PyTorch. Keras guarda .h5 directamente (formato HDF5 heredado, aún legible). Tras exportar, carga siempre el archivo con onnxruntime y compara sus probabilidades con el modelo original: una conversión puede cambiar resultados en silencio."
          ),
          steps: [
            { t: T("Random Forest (scikit-learn) → ONNX.", "Random Forest (scikit-learn) → ONNX."),
              k: "py", code: "import numpy as np\nfrom skl2onnx import to_onnx\n\nonx = to_onnx(rf, Xtr.to_numpy()[:1].astype(np.float32), options={\"zipmap\": False})\nwith open(\"rf.onnx\", \"wb\") as f:\n    f.write(onx.SerializeToString())" },
            { t: T("XGBoost → ONNX (the model must be trained on arrays, without column names).", "XGBoost → ONNX (el modelo debe entrenarse con arrays, sin nombres de columna)."),
              k: "py", code: "from onnxmltools import convert_xgboost\nfrom onnxmltools.convert.common.data_types import FloatTensorType\n\nonx = convert_xgboost(model, initial_types=[(\"features\", FloatTensorType([None, Xtr.shape[1]]))])\nwith open(\"xgb.onnx\", \"wb\") as f:\n    f.write(onx.SerializeToString())" },
            { t: T("U-Net: PyTorch → ONNX, or Keras → .h5.", "U-Net: PyTorch → ONNX, o Keras → .h5."),
              k: "py", code: "net.load_state_dict(torch.load(\"models/unet_best.pt\"))\nnet.eval()\ndummy = torch.randn(1, 6, 128, 128)\ntorch.onnx.export(net, dummy, \"unet.onnx\", input_names=[\"fields\"], output_names=[\"logits\"],\n                  dynamic_axes={\"fields\": {0: \"batch\"}, \"logits\": {0: \"batch\"}})\n\n# Keras alternative:  keras_model.save(\"unet.h5\")" },
            { t: T("Check the exported file.", "Comprueba el archivo exportado."),
              k: "py", code: "import onnx\nimport onnxruntime as ort\n\nonnx.checker.check_model(onnx.load(\"xgb.onnx\"))\nsess = ort.InferenceSession(\"xgb.onnx\")\nlabels, proba = sess.run(None, {\"features\": Xte.to_numpy().astype(np.float32)})\nnp.testing.assert_allclose(proba[:, 1], model.predict_proba(Xte.to_numpy())[:, 1], atol=1e-4)\nprint(\"ONNX OK\")" }
          ],
          tip: T("ONNX models work with float32. Convert inputs with .astype(np.float32), or you will get a type error.", "Los modelos ONNX trabajan con float32. Convierte las entradas con .astype(np.float32) o tendrás un error de tipo."),
          quiz: { q: T("After exporting, why compare ONNX probabilities with the original model?", "Tras exportar, ¿por qué comparar las probabilidades ONNX con el modelo original?"),
            a: [T("Conversions can silently change results; the delivered file must behave like the evaluated model", "Las conversiones pueden cambiar resultados en silencio; el archivo entregado debe comportarse como el modelo evaluado"), T("To train it again", "Para volver a entrenarlo"), T("It is not necessary", "No es necesario")], ok: 0,
            why: T("The card's metrics describe the evaluated model. They are only true for the file if both agree.", "Las métricas de la ficha describen el modelo evaluado. Solo valen para el archivo si ambos coinciden.") }
        },
        advanced: {
          goal: T("Implement ModelManager: save each version with its card, never overwrite, and load with integrity checks.", "Implementar ModelManager: guardar cada versión con su ficha, nunca sobrescribir y cargar comprobando integridad."),
          learn: T(
            "ModelManager is the single door to models/. save() copies the exported file into models/<name>/<version>/, computes its SHA-256 checksum and writes card.json. load() picks a version (or the latest), checks the checksum and returns the file with its card. A dataclass keeps the card's fields explicit, so forgetting one is a coding error, not a surprise for users.",
            "ModelManager es la única puerta a models/. save() copia el archivo exportado en models/<nombre>/<versión>/, calcula su checksum SHA-256 y escribe card.json. load() elige una versión (o la última), verifica el checksum y devuelve el archivo con su ficha. Una dataclass mantiene explícitos los campos de la ficha, así olvidar uno es un error de código y no una sorpresa para los usuarios."
          ),
          steps: [
            { t: T("The ModelManager.", "El ModelManager."),
              k: "src/{{PKG}}/registry/model_manager.py", code: "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass, field\nfrom datetime import datetime, timezone\nfrom pathlib import Path\n\n\n@dataclass\nclass ModelCard:\n    name: str\n    version: str                      # SemVer: 1.0.0\n    framework: str                    # \"xgboost\", \"pytorch\", \"keras\"...\n    file_format: str                  # \"onnx\" or \"h5\"\n    data: dict                        # sources, region, period, label rule\n    split: dict                       # train / val / test periods\n    epochs: int | None\n    hyperparameters: dict\n    metrics_all: dict                 # on every test day\n    metrics_extremes: dict            # only on extreme events\n    counts: dict                      # detections, misses, false_alarms\n    limitations: list[str] = field(default_factory=list)\n    created_at: str = field(\n        default_factory=lambda: datetime.now(timezone.utc).isoformat(timespec=\"seconds\"))\n    sha256: str = \"\"\n\n\nclass ModelManager:\n    \"\"\"Stores models as models/<name>/<version>/{model.<ext>, card.json}.\"\"\"\n\n    def __init__(self, root: str | Path = \"models\"):\n        self.root = Path(root)\n\n    def save(self, model_file: str | Path, card: ModelCard) -> Path:\n        src = Path(model_file)\n        dest = self.root / card.name / card.version\n        if dest.exists():\n            raise FileExistsError(f\"{card.name} {card.version} already exists: bump the version\")\n        dest.mkdir(parents=True)\n        target = dest / f\"model.{card.file_format}\"\n        target.write_bytes(src.read_bytes())\n        card.sha256 = hashlib.sha256(target.read_bytes()).hexdigest()\n        (dest / \"card.json\").write_text(json.dumps(asdict(card), indent=2), encoding=\"utf-8\")\n        return target\n\n    def versions(self, name: str) -> list[str]:\n        folder = self.root / name\n        if not folder.exists():\n            return []\n        return sorted((p.name for p in folder.iterdir() if p.is_dir()),\n                      key=lambda v: tuple(int(x) for x in v.split(\".\")))\n\n    def load(self, name: str, version: str = \"latest\") -> tuple[Path, dict]:\n        if version == \"latest\":\n            found = self.versions(name)\n            if not found:\n                raise FileNotFoundError(name)\n            version = found[-1]\n        dest = self.root / name / version\n        card = json.loads((dest / \"card.json\").read_text(encoding=\"utf-8\"))\n        model = dest / f\"model.{card['file_format']}\"\n        if hashlib.sha256(model.read_bytes()).hexdigest() != card[\"sha256\"]:\n            raise ValueError(\"Checksum mismatch: the model file was modified\")\n        return model, card" },
            { t: T("Register the model you just evaluated.", "Registra el modelo que acabas de evaluar."),
              k: "py", code: "from {{PKG}}.evaluation.report import report\nfrom {{PKG}}.registry.model_manager import ModelCard, ModelManager\n\nresult = report(yte, model.predict_proba(Xte.to_numpy())[:, 1], threshold=best_t)\ncard = ModelCard(\n    name=\"rain-xgb\", version=\"1.0.0\", framework=\"xgboost\", file_format=\"onnx\",\n    data={\"source\": \"Open-Meteo Historical API (ERA5)\", \"label_rule\": \"monthly p99\"},\n    split={\"train\": \"1991-2014\", \"val\": \"2015-2019\", \"test\": \"2020-2024\"},\n    epochs=model.best_iteration + 1,\n    hyperparameters={**model.get_params(), \"threshold\": float(best_t)},\n    **result,\n    limitations=[\"single location\", \"daily resolution\"],\n)\nModelManager().save(\"xgb.onnx\", card)" },
            { t: T("Test it (tmp_path is a temporary folder that pytest gives you).", "Pruébalo (tmp_path es una carpeta temporal que te da pytest)."),
              k: "tests/test_model_manager.py", code: "import pytest\n\nfrom {{PKG}}.registry.model_manager import ModelCard, ModelManager\n\n\ndef card(version=\"1.0.0\"):\n    return ModelCard(name=\"rain-xgb\", version=version, framework=\"xgboost\", file_format=\"onnx\",\n                     data={}, split={}, epochs=None, hyperparameters={}, metrics_all={},\n                     metrics_extremes={}, counts={})\n\n\ndef test_roundtrip_and_no_overwrite(tmp_path):\n    f = tmp_path / \"m.onnx\"\n    f.write_bytes(b\"fake-model\")\n    mm = ModelManager(tmp_path / \"models\")\n    mm.save(f, card(\"1.0.0\"))\n    mm.save(f, card(\"1.10.0\"))\n    path, loaded = mm.load(\"rain-xgb\")\n    assert loaded[\"version\"] == \"1.10.0\"          # numeric, not alphabetical order\n    with pytest.raises(FileExistsError):\n        mm.save(f, card(\"1.0.0\"))" }
          ],
          tip: T("Sorting versions as text puts 1.10.0 before 1.9.0. That is why versions() converts each part to int, and why there is a test for it.", "Ordenar versiones como texto pone 1.10.0 antes que 1.9.0. Por eso versions() convierte cada parte a int, y por eso hay un test para ello."),
          quiz: { q: T("load() finds that the file's SHA-256 does not match the card. What does it mean?", "load() detecta que el SHA-256 del archivo no coincide con la ficha. ¿Qué significa?"),
            a: [T("The model file was changed after registration, so the card no longer describes it", "El archivo del modelo cambió tras registrarse, así que la ficha ya no lo describe"), T("The model is more accurate", "El modelo es más preciso"), T("Nothing important", "Nada importante")], ok: 0,
            why: T("The checksum ties the card's numbers to one exact file.", "El checksum ata los números de la ficha a un archivo exacto.") }
        },
        expert: {
          goal: T("Govern the model's life: semantic versions, full traceability, release and monitoring.", "Gobernar la vida del modelo: versiones semánticas, trazabilidad completa, publicación y monitoreo."),
          learn: T(
            "Version models like software: MAJOR when inputs or outputs change (users must adapt), MINOR when retrained with new data or a better architecture, PATCH for fixes that do not change behaviour. Record the Git commit, the data hash and the library versions in the card so anyone can rebuild it. Publish with a tag and a GitHub Release. After delivery, monitor: if the input distribution or the share of warnings drifts, the model needs review.",
            "Versiona los modelos como software: MAJOR cuando cambian entradas o salidas (los usuarios deben adaptarse), MINOR cuando se reentrena con datos nuevos o mejor arquitectura, PATCH para correcciones que no cambian el comportamiento. Registra en la ficha el commit de Git, el hash de los datos y las versiones de librerías para que cualquiera pueda reconstruirlo. Publica con una etiqueta y una GitHub Release. Tras la entrega, monitorea: si la distribución de entradas o la proporción de avisos se desvía, el modelo necesita revisión."
          ),
          steps: [
            { t: T("Add traceability fields automatically.", "Añade campos de trazabilidad automáticamente."),
              k: "py", code: "import hashlib\nimport subprocess\nfrom importlib.metadata import version\n\ngit_commit = subprocess.check_output([\"git\", \"rev-parse\", \"HEAD\"], text=True).strip()\ndata_hash = hashlib.sha256(open(\"data/processed/labelled_base.parquet\", \"rb\").read()).hexdigest()\ncard.data |= {\"sha256\": data_hash}\ncard.hyperparameters |= {\n    \"git_commit\": git_commit,\n    \"libs\": {p: version(p) for p in (\"xgboost\", \"onnx\", \"onnxruntime\", \"scikit-learn\")},\n}" },
            { t: T("Release it.", "Publícalo."),
              k: "sh", code: 'git tag -a model-rain-v1.0.0 -m "rain-xgb 1.0.0"\ngit push origin model-rain-v1.0.0\ngh release create model-rain-v1.0.0 models/rain-xgb/1.0.0/model.onnx models/rain-xgb/1.0.0/card.json --notes-file CHANGELOG.md' },
            { t: T("A simple drift check to run every month.", "Un control de deriva sencillo para correr cada mes."),
              k: "py", code: "recent_rate = warnings_last_30_days.mean()\nexpected = card[\"counts\"][\"detections\"] + card[\"counts\"][\"false_alarms\"]\nexpected_rate = expected / card[\"metrics_all\"][\"n_days\"]\nif abs(recent_rate - expected_rate) > 3 * expected_rate:\n    print(\"Warning rate drifted: review the model\")" }
          ],
          tip: T("Deliver as a checklist: model file, card.json, config.yaml, data card, test report, tag and release notes. If one is missing, it is not delivered.", "Entrega como lista de control: archivo del modelo, card.json, config.yaml, ficha de datos, informe de tests, etiqueta y notas de publicación. Si falta uno, no está entregado."),
          quiz: { q: T("You add two new input features and retrain. Which version change?", "Añades dos variables de entrada nuevas y reentrenas. ¿Qué cambio de versión?"),
            a: [T("PATCH: 1.0.1", "PATCH: 1.0.1"), T("MINOR: 1.1.0", "MINOR: 1.1.0"), T("MAJOR: 2.0.0", "MAJOR: 2.0.0")], ok: 2,
            why: T("The input contract changed: every consumer must now send two more values.", "Cambió el contrato de entrada: cada consumidor debe enviar ahora dos valores más.") }
        }
      }
    }
  ]
};
