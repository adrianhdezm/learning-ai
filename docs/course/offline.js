/* Limited-internet mode — Extreme Weather AI Lab
   Shown when the student chooses "Internet: Limited" at the top of the page.
   - kit: what to download once on a connected computer and carry on a USB drive.
   - lessons: an offline version for each lesson that normally needs internet (keyed "<module>-<level>").
   Extra tokens: {{USB}} the USB drive, {{WH}} the wheelhouse folder (quoted), {{UVZIP}} the uv file for the OS,
   {{PLAT}} pip platform flags for the OS, {{XGB}} xgboost-cpu (Windows/Linux) or xgboost (macOS).
   Sizes in MB were measured in December 2026 for Python 3.12; they grow slowly with new releases. */
{
  const R = String.raw;

  window.OFFLINE = {
    kit: [
      { id: "course", title: T("This course", "Este curso"),
        what: T("Download the repository as ZIP (Code → Download ZIP) and open docs/course/index.html: the whole course works without internet.", "Descarga el repositorio como ZIP (Code → Download ZIP) y abre docs/course/index.html: todo el curso funciona sin internet."),
        mb: { win: 1, mac: 1, linux: 1 } },
      { id: "account", title: T("GitHub account", "Cuenta de GitHub"),
        what: T("Not a download: create it, turn on two-factor authentication and copy your private noreply email at your first good connection (module “Create the repository”, Intermediate level).", "No es una descarga: créala, activa la autenticación en dos pasos y copia tu email privado noreply en tu primera buena conexión (módulo “Crea el repositorio”, nivel Intermedio)."),
        label: T("online · 15 min", "en línea · 15 min"), mb: { win: null, mac: null, linux: null } },
      { id: "git", title: T("Git installer", "Instalador de Git"),
        what: { win: T("Git for Windows, “64-bit Git for Windows Setup”, from git-scm.com/download/win (about 65 MB, includes Git LFS).", "Git for Windows, “64-bit Git for Windows Setup”, desde git-scm.com/download/win (unos 65 MB, incluye Git LFS)."),
                mac: T("“Command Line Tools for Xcode” .dmg from developer.apple.com/download (free Apple ID; large, download it where the connection is good), plus the macOS zip of Git LFS from git-lfs.com, unzipped.", "El .dmg “Command Line Tools for Xcode” desde developer.apple.com/download (Apple ID gratuito; es grande, descárgalo donde la conexión sea buena), más el zip de Git LFS para macOS desde git-lfs.com, descomprimido."),
                linux: T(".deb files from a computer with the same Ubuntu version: sudo apt-get install --download-only git git-lfs, then copy /var/cache/apt/archives/*.deb (a few MB).", "Archivos .deb desde una computadora con la misma versión de Ubuntu: sudo apt-get install --download-only git git-lfs y copia /var/cache/apt/archives/*.deb (pocos MB).") },
        mb: { win: 65, mac: null, linux: 5 } },
      { id: "uv", title: T("uv", "uv"),
        what: T("One file from github.com/astral-sh/uv/releases: {{UVZIP}}.", "Un archivo desde github.com/astral-sh/uv/releases: {{UVZIP}}."),
        mb: { win: 16, mac: 15, linux: 17 } },
      { id: "python", title: T("Python 3.12", "Python 3.12"),
        what: { win: T("“Windows installer (64-bit)” for Python 3.12 from python.org/downloads/windows (about 25 MB).", "“Windows installer (64-bit)” de Python 3.12 desde python.org/downloads/windows (unos 25 MB)."),
                mac: T("“macOS 64-bit universal2 installer” for Python 3.12 from python.org/downloads/macos (about 45 MB).", "“macOS 64-bit universal2 installer” de Python 3.12 desde python.org/downloads/macos (unos 45 MB)."),
                linux: T("uv's own Python archive, saved in a python-mirror folder (see the commands below).", "El archivo de Python de uv, guardado en una carpeta python-mirror (mira los comandos de abajo).") },
        mb: { win: 25, mac: 45, linux: 34 } },
      { id: "wheels", title: T("Wheelhouse: every library of the course", "Wheelhouse: todas las librerías del curso"),
        what: T("A folder of .whl files for your system and Python 3.12: 86 packages, from numpy to onnxruntime and pytest.", "Una carpeta de archivos .whl para tu sistema y Python 3.12: 86 paquetes, de numpy a onnxruntime y pytest."),
        mb: { win: 186, mac: 177, linux: 225 } },
      { id: "torch", opt: true, title: T("PyTorch, only for the U-Net", "PyTorch, solo para la U-Net"),
        what: { win: T("torch wheel from PyPI, CPU build.", "Wheel de torch desde PyPI, versión CPU."), mac: T("torch wheel from PyPI.", "Wheel de torch desde PyPI."),
                linux: T("Use the CPU build from download.pytorch.org/whl/cpu. The default Linux build pulls several GB of GPU libraries.", "Usa la versión CPU de download.pytorch.org/whl/cpu. La versión por defecto de Linux arrastra varios GB de librerías de GPU.") },
        mb: { win: 132, mac: 125, linux: null } },
      { id: "data", title: T("Data", "Datos"),
        what: T("data/raw/daily.csv for your city, 1991–2024 (well under 1 MB). One person downloads it and copies it to everyone.", "data/raw/daily.csv de tu ciudad, 1991–2024 (bastante menos de 1 MB). Una persona lo descarga y lo copia a todos."),
        mb: { win: 1, mac: 1, linux: 1 } },
      { id: "vscode", opt: true, title: T("VS Code and its Python extension", "VS Code y su extensión de Python"),
        what: T("The VS Code installer, plus three .vsix files from the Marketplace (“Download Extension”): ms-python.python, ms-python.vscode-pylance, ms-python.debugpy.", "El instalador de VS Code y tres archivos .vsix del Marketplace (“Download Extension”): ms-python.python, ms-python.vscode-pylance, ms-python.debugpy."),
        mb: { win: null, mac: null, linux: null } }
    ],

    /* The file the teacher downloads the wheelhouse from (also in docs/course/offline/requirements-offline.txt). */
    requirements: "# Extreme Weather AI Lab: every library used in the course\nnumpy\npandas\nmatplotlib\nrequests\npython-dotenv\npyyaml\nxarray\nnetcdf4\npyarrow\ncdsapi\ndask\nzarr\nscikit-learn\n{{XGB}}\nonnx\nonnxruntime\nskl2onnx\nonnxmltools\npydantic\npytest\nruff\npre-commit\ncommitizen",

    prepare: {
      win: R`# On a computer WITH internet (PowerShell). E: is the USB drive.
New-Item -ItemType Directory -Force E:\kit
Set-Location E:\kit
# 1. This course
curl.exe -L -o learning-ai.zip https://github.com/adrianhdezm/learning-ai/archive/refs/heads/main.zip
# 2. uv
curl.exe -L -O https://github.com/astral-sh/uv/releases/latest/download/{{UVZIP}}
# 3. Wheelhouse for Windows + Python 3.12 (save requirements-offline.txt here first)
uvx pip download -r requirements-offline.txt -d wheelhouse --only-binary=:all: {{PLAT}} --python-version 3.12 --implementation cp
# 4. Optional: PyTorch for the U-Net
uvx pip download torch -d wheelhouse --only-binary=:all: {{PLAT}} --python-version 3.12 --implementation cp
# 5. Git and Python installers: download them in the browser (see the list above)`,
      mac: R`# On a computer WITH internet. /Volumes/USB is the USB drive.
mkdir -p /Volumes/USB/kit && cd /Volumes/USB/kit
# 1. This course
curl -L -o learning-ai.zip https://github.com/adrianhdezm/learning-ai/archive/refs/heads/main.zip
# 2. uv
curl -L -O https://github.com/astral-sh/uv/releases/latest/download/{{UVZIP}}
# 3. Wheelhouse for macOS (Apple silicon) + Python 3.12 (save requirements-offline.txt here first)
uvx pip download -r requirements-offline.txt -d wheelhouse --only-binary=:all: {{PLAT}} --python-version 3.12 --implementation cp
# 4. Optional: PyTorch for the U-Net
uvx pip download torch -d wheelhouse --only-binary=:all: {{PLAT}} --python-version 3.12 --implementation cp
# Intel Mac: use --platform macosx_10_13_x86_64 instead, and uv-x86_64-apple-darwin.tar.gz`,
      linux: R`# On a computer WITH internet. /media/$USER/USB is the USB drive.
mkdir -p /media/$USER/USB/kit && cd /media/$USER/USB/kit
# 1. This course
curl -L -o learning-ai.zip https://github.com/adrianhdezm/learning-ai/archive/refs/heads/main.zip
# 2. uv
curl -L -O https://github.com/astral-sh/uv/releases/latest/download/{{UVZIP}}
# 3. Wheelhouse for Linux x86-64 + Python 3.12 (save requirements-offline.txt here first)
uvx pip download -r requirements-offline.txt -d wheelhouse --only-binary=:all: {{PLAT}} --python-version 3.12 --implementation cp
# 4. Optional: PyTorch CPU build for the U-Net
uvx pip download torch -d wheelhouse --index-url https://download.pytorch.org/whl/cpu --only-binary=:all: {{PLAT}} --python-version 3.12 --implementation cp
# 5. Python for uv: print the download URL, then save the file as python-mirror/<release>/<file name>
uv python list 3.12 --show-urls --only-downloads
#   e.g. python-mirror/20260718/cpython-3.12.13+20260718-x86_64-unknown-linux-gnu-install_only_stripped.tar.gz
#   (write "+" where the URL shows "%2B"; the kit and the students must use the same uv version)`
    },

    layout: {
      win: "E:\\kit\\\n├── learning-ai.zip            this course\n├── Git-…-64-bit.exe\n├── {{UVZIP}}\n├── python-3.12.…-amd64.exe\n├── requirements-offline.txt\n├── wheelhouse\\                *.whl files\n└── data\\daily.csv",
      mac: "/Volumes/USB/kit/\n├── learning-ai.zip            this course\n├── Command_Line_Tools_….dmg\n├── {{UVZIP}}\n├── python-3.12.…-macos11.pkg\n├── requirements-offline.txt\n├── wheelhouse/                *.whl files\n└── data/daily.csv",
      linux: "/media/$USER/USB/kit/\n├── learning-ai.zip            this course\n├── git-debs/                  *.deb\n├── {{UVZIP}}\n├── python-mirror/<release>/cpython-3.12…tar.gz\n├── requirements-offline.txt\n├── wheelhouse/                *.whl files\n└── data/daily.csv"
    },

    lessons: {
      "repo-basic": {
        note: T("No internet? Install Git from the installer in your kit. Everything else in this lesson works offline: Git keeps the whole history on your own computer.",
                "¿Sin internet? Instala Git con el instalador de tu kit. Todo lo demás de esta lección funciona sin conexión: Git guarda todo el historial en tu propia computadora."),
        steps: [
          { t: T("Install Git from the USB drive, then continue with steps 2–4 below.", "Instala Git desde la memoria USB y continúa con los pasos 2–4 de abajo."), k: "sh",
            code: { win: R`Get-ChildItem E:\kit\Git-*-64-bit.exe | ForEach-Object { Start-Process $_.FullName -Wait }
# close and reopen PowerShell, then:
git --version`,
                    mac: "open /Volumes/USB/kit/Command_Line_Tools_*.dmg   # run the .pkg inside\nxcode-select -p                                   # prints the tools folder when installed\ngit --version",
                    linux: "cd /media/$USER/USB/kit/git-debs\nsudo dpkg -i *.deb\ngit --version" } }
        ]
      },
      "repo-intermediate": {
        note: T("GitHub needs internet; Git does not. Do steps 1–3 below (account, two-factor authentication, private email) at your first good connection: about 15 minutes. The GitHub CLI is optional; on Windows the first push signs you in through the browser. Then commit offline all week and push everything in one go when you reach a connection. Between computers without internet, carry the repository as a single file: a Git bundle.",
                "GitHub necesita internet; Git no. Haz los pasos 1–3 de abajo (cuenta, autenticación en dos pasos, email privado) en tu primera buena conexión: unos 15 minutos. La CLI de GitHub es opcional; en Windows el primer push inicia sesión por el navegador. Luego haz commits sin conexión toda la semana y sube todo de una vez cuando tengas conexión. Entre computadoras sin internet, lleva el repositorio en un solo archivo: un bundle de Git."),
        steps: [
          { t: T("Steps 5–6 below (.gitignore and commit) need no internet. Then pack the whole repository into one file on the USB drive.", "Los pasos 5–6 de abajo (.gitignore y commit) no necesitan internet. Después empaqueta todo el repositorio en un archivo en la USB."), k: "sh",
            code: { win: R`git bundle create E:\{{PROJ}}.bundle --all
git bundle verify E:\{{PROJ}}.bundle`, unix: "git bundle create {{USB}}/{{PROJ}}.bundle --all\ngit bundle verify {{USB}}/{{PROJ}}.bundle" } },
          { t: T("On another computer, clone from the bundle.", "En otra computadora, clona desde el bundle."), k: "sh",
            code: { win: R`git clone E:\{{PROJ}}.bundle {{PROJ}}`, unix: "git clone {{USB}}/{{PROJ}}.bundle {{PROJ}}" } },
          { t: T("Bring a teammate's new commits from their bundle.", "Trae los commits nuevos de un compañero desde su bundle."), k: "sh",
            code: { win: R`git pull E:\{{PROJ}}.bundle main`, unix: "git pull {{USB}}/{{PROJ}}.bundle main" } },
          { t: T("When you have internet: create the GitHub repository and push (steps 7–8 below). All offline commits go up together.", "Cuando tengas internet: crea el repositorio en GitHub y haz push (pasos 7–8 de abajo). Todos los commits hechos sin conexión suben juntos.") }
        ]
      },
      "repo-advanced": {
        note: T("The PR template and CODEOWNERS are plain files: create and commit them offline (steps 1–2). Rulesets and the licence chooser are GitHub settings: write a short list of what to configure and do it in a few minutes on your next connection.",
                "La plantilla de PR y CODEOWNERS son archivos normales: créalos y haz commit sin conexión (pasos 1–2). Los rulesets y el selector de licencia son ajustes de GitHub: apunta qué configurar y hazlo en unos minutos en tu próxima conexión."),
        steps: []
      },
      "repo-expert": {
        note: T("Git LFS comes with Git for Windows; on macOS and Linux it is in your kit. pre-commit normally downloads its hooks from GitHub the first time: use local hooks instead, which run the ruff already installed from your wheelhouse.",
                "Git LFS viene con Git for Windows; en macOS y Linux está en tu kit. pre-commit normalmente descarga sus hooks de GitHub la primera vez: usa hooks locales, que ejecutan el ruff ya instalado desde tu wheelhouse."),
        steps: [
          { t: T("Check Git LFS.", "Comprueba Git LFS."), k: "sh",
            code: { win: "git lfs version", mac: "cd /Volumes/USB/kit/git-lfs-*/ && sudo ./install.sh\ngit lfs version", linux: "git lfs version   # installed with the git-lfs .deb from the kit" } },
          { t: T("Use local hooks: no download needed.", "Usa hooks locales: no hace falta descargar nada."), k: ".pre-commit-config.yaml",
            code: "repos:\n  - repo: local\n    hooks:\n      - id: ruff\n        name: ruff check\n        entry: uv run ruff check --fix\n        language: system\n        types: [python]\n      - id: ruff-format\n        name: ruff format\n        entry: uv run ruff format\n        language: system\n        types: [python]" },
          { t: T("Install pre-commit and ruff from the wheelhouse and run the hooks.", "Instala pre-commit y ruff desde el wheelhouse y ejecuta los hooks."), k: "sh",
            code: "uv add --dev pre-commit ruff\nuv run pre-commit install\nuv run pre-commit run --all-files" }
        ]
      },
      "git-intermediate": {
        note: T("Branches live on your computer, so the whole flow works offline except the pull request. Review can be offline too: the reviewer fetches your branch from a bundle and reads the diff.",
                "Las ramas viven en tu computadora, así que todo el flujo funciona sin conexión excepto el pull request. La revisión también puede ser sin conexión: quien revisa trae tu rama desde un bundle y lee el diff."),
        steps: [
          { t: T("Work on the branch as in steps 1–2 below, then put it on the USB drive.", "Trabaja en la rama como en los pasos 1–2 de abajo y luego ponla en la USB."), k: "sh",
            code: { win: R`git bundle create E:\{{PROJ}}.bundle --all`, unix: "git bundle create {{USB}}/{{PROJ}}.bundle --all" } },
          { t: T("The reviewer fetches the branch and reads the changes.", "Quien revisa trae la rama y lee los cambios."), k: "sh",
            code: { win: R`git fetch E:\{{PROJ}}.bundle feat/label-extremes:review/label-extremes
git log --oneline main..review/label-extremes
git diff main...review/label-extremes`, unix: "git fetch {{USB}}/{{PROJ}}.bundle feat/label-extremes:review/label-extremes\ngit log --oneline main..review/label-extremes\ngit diff main...review/label-extremes" } },
          { t: T("If approved, merge on main with a merge commit, and push when you are online.", "Si se aprueba, fusiona en main con un commit de merge y haz push cuando tengas conexión."), k: "sh",
            code: 'git switch main\ngit merge --no-ff review/label-extremes -m "merge: feat/label-extremes"\ngit branch -d review/label-extremes' }
        ]
      },
      "git-advanced": {
        note: T("Rebase, conflict resolution, stash and amend are all offline. Only `git fetch origin` needs a connection: fetch the latest main from a bundle instead.",
                "Rebase, resolución de conflictos, stash y amend funcionan sin conexión. Solo `git fetch origin` necesita conexión: trae el último main desde un bundle."),
        steps: [
          { t: T("Fetch main from the bundle and rebase on it.", "Trae main desde el bundle y haz rebase sobre él."), k: "sh",
            code: { win: R`git fetch E:\{{PROJ}}.bundle main:refs/remotes/usb/main
git rebase usb/main`, unix: "git fetch {{USB}}/{{PROJ}}.bundle main:refs/remotes/usb/main\ngit rebase usb/main" } }
        ]
      },
      "git-expert": {
        note: T("Commitizen installs from your wheelhouse and `cz commit`, `cz bump` and `git bisect` all work offline. Tags stay on your computer until your next connection: then `git push --follow-tags` sends the commits and their tags together.",
                "Commitizen se instala desde tu wheelhouse y `cz commit`, `cz bump` y `git bisect` funcionan sin conexión. Las etiquetas se quedan en tu computadora hasta tu próxima conexión: entonces `git push --follow-tags` envía los commits y sus etiquetas juntos."),
        steps: []
      },
      "uv-basic": {
        note: T("Install uv from the file in your kit, copy the wheelhouse to your disk and tell uv to work offline from it. From then on every `uv add` in this course works without internet, as long as the package is in the wheelhouse. USB paths in the commands are examples: change them to your drive.",
                "Instala uv desde el archivo de tu kit, copia el wheelhouse a tu disco y dile a uv que trabaje sin conexión desde él. A partir de ahí cada `uv add` del curso funciona sin internet, siempre que el paquete esté en el wheelhouse. Las rutas de la USB son ejemplos: cámbialas por tu unidad."),
        steps: [
          { t: T("Install uv from the kit.", "Instala uv desde el kit."), k: "sh",
            code: { win: R`New-Item -ItemType Directory -Force "$HOME\.local\bin"
Expand-Archive E:\kit\{{UVZIP}} -DestinationPath "$HOME\.local\bin" -Force
$p = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$HOME\.local\bin;$p", "User")
# close and reopen PowerShell, then:
uv --version`,
                    mac: "mkdir -p ~/.local/bin\ntar -xzf /Volumes/USB/kit/{{UVZIP}} -C ~/.local/bin --strip-components=1\necho 'export PATH=\"$HOME/.local/bin:$PATH\"' >> ~/.zshrc\nsource ~/.zshrc\nuv --version",
                    linux: "mkdir -p ~/.local/bin\ntar -xzf /media/$USER/USB/kit/{{UVZIP}} -C ~/.local/bin --strip-components=1\necho 'export PATH=\"$HOME/.local/bin:$PATH\"' >> ~/.bashrc\nsource ~/.bashrc\nuv --version" } },
          { t: T("Copy the wheelhouse and make uv use it, offline, in every terminal.", "Copia el wheelhouse y haz que uv lo use, sin conexión, en cada terminal."), k: "sh",
            code: { win: R`Copy-Item E:\kit\wheelhouse {{WH}} -Recurse
[Environment]::SetEnvironmentVariable("UV_OFFLINE", "1", "User")
[Environment]::SetEnvironmentVariable("UV_NO_INDEX", "1", "User")
[Environment]::SetEnvironmentVariable("UV_FIND_LINKS", {{WH}}, "User")
# close and reopen PowerShell, then check:
$env:UV_FIND_LINKS`,
                    mac: "cp -R /Volumes/USB/kit/wheelhouse {{WH}}\ncat >> ~/.zshrc <<'EOF'\nexport UV_OFFLINE=1\nexport UV_NO_INDEX=1\nexport UV_FIND_LINKS={{WH}}\nEOF\nsource ~/.zshrc\necho \"$UV_FIND_LINKS\"",
                    linux: "cp -r /media/$USER/USB/kit/wheelhouse {{WH}}\ncat >> ~/.bashrc <<'EOF'\nexport UV_OFFLINE=1\nexport UV_NO_INDEX=1\nexport UV_FIND_LINKS={{WH}}\nEOF\nsource ~/.bashrc\necho \"$UV_FIND_LINKS\"" } },
          { t: T("Install Python 3.12 from the kit. Then do steps 2–4 below: uv init, uv add and the commit all work offline.", "Instala Python 3.12 desde el kit. Luego haz los pasos 2–4 de abajo: uv init, uv add y el commit funcionan sin conexión."), k: "sh",
            code: { win: R`Get-ChildItem E:\kit\python-3.12*-amd64.exe | ForEach-Object { Start-Process $_.FullName -Wait }
# tick "Add python.exe to PATH" in the installer, reopen PowerShell, then:
uv python find 3.12`,
                    mac: "open /Volumes/USB/kit/python-3.12*-macos11.pkg\nuv python find 3.12",
                    linux: "cp -r /media/$USER/USB/kit/python-mirror ~/python-mirror\nUV_PYTHON_INSTALL_MIRROR=\"file://$HOME/python-mirror\" uv python install 3.12\nuv python find 3.12" } }
        ]
      },
      "uv-intermediate": {
        note: T("`uv python install` downloads Python, but you already installed it from the kit. Dev tools come from the wheelhouse like any package. Note: uv.lock records the wheelhouse folder as the source of every package, so the whole class should use the same folder path.",
                "`uv python install` descarga Python, pero ya lo instalaste desde el kit. Las herramientas dev vienen del wheelhouse como cualquier paquete. Ojo: uv.lock registra la carpeta del wheelhouse como origen de cada paquete, así que toda la clase debe usar la misma ruta."),
        steps: [
          { t: T("Pin the Python you installed and add the dev tools.", "Fija el Python que instalaste y añade las herramientas dev."), k: "sh",
            code: "uv python pin 3.12\nuv add --dev pytest ruff\nuv run pytest" },
          { t: T("Later, on a computer with internet: point the lock back to PyPI so anyone can install it online.", "Después, en una computadora con internet: vuelve a apuntar el lock a PyPI para que cualquiera lo instale en línea."), k: "sh",
            code: { win: 'Remove-Item Env:UV_OFFLINE, Env:UV_NO_INDEX, Env:UV_FIND_LINKS   # only for this terminal\nRemove-Item uv.lock\nuv lock\ngit commit -am "build: relock dependencies against PyPI"',
                    unix: 'unset UV_OFFLINE UV_NO_INDEX UV_FIND_LINKS   # only for this terminal\nrm uv.lock\nuv lock\ngit commit -am "build: relock dependencies against PyPI"' } }
        ]
      },
      "uv-advanced": {
        note: T("PyTorch is the largest download of the course. With limited internet, follow the XGBoost / Random Forest path first: it needs no PyTorch and fully covers point prediction. Add the dl group only if your kit has the torch wheels. `uvx` downloads tools: use `uv run ruff` instead.",
                "PyTorch es la descarga más grande del curso. Con internet limitado, sigue primero el camino XGBoost / Random Forest: no necesita PyTorch y cubre por completo la predicción puntual. Añade el grupo dl solo si tu kit tiene los wheels de torch. `uvx` descarga herramientas: usa `uv run ruff` en su lugar."),
        steps: [
          { t: T("Only if torch is in your wheelhouse:", "Solo si torch está en tu wheelhouse:"), k: "sh", code: "uv add --group dl torch\nuv run ruff format ." }
        ]
      },
      "uv-expert": {
        note: T("This is how a teacher, or anyone with a good connection, prepares the wheelhouse for a whole class. pip can download wheels for a different operating system than the one it runs on: choose the students' system at the top of the page and the command below adapts.",
                "Así prepara el wheelhouse un docente, o cualquiera con buena conexión, para toda la clase. pip puede descargar wheels para un sistema operativo distinto del que usa: elige arriba el sistema de los estudiantes y el comando de abajo se adapta."),
        steps: [
          { t: T("Save the list of libraries.", "Guarda la lista de librerías."), k: "requirements-offline.txt", code: "@requirements" },
          { t: T("Download all wheels for the students' system and Python 3.12.", "Descarga todos los wheels para el sistema de los estudiantes y Python 3.12."), k: "sh",
            code: "uvx pip download -r requirements-offline.txt -d wheelhouse --only-binary=:all: {{PLAT}} --python-version 3.12 --implementation cp" },
          { t: T("Check it like a student would: a fresh project, offline, from the wheelhouse only.", "Compruébalo como lo haría un estudiante: un proyecto nuevo, sin conexión, solo desde el wheelhouse."), k: "sh",
            code: { win: R`$env:UV_OFFLINE = "1"; $env:UV_NO_INDEX = "1"; $env:UV_FIND_LINKS = "$PWD\wheelhouse"
uv init --package --python 3.12 check-kit
Set-Location check-kit
uv add -r ..\requirements-offline.txt
uv run python -c "import pandas, xgboost, onnxruntime; print('kit OK')"`,
                    unix: "export UV_OFFLINE=1 UV_NO_INDEX=1 UV_FIND_LINKS=\"$PWD/wheelhouse\"\nuv init --package --python 3.12 check-kit\ncd check-kit\nuv add -r ../requirements-offline.txt\nuv run python -c \"import pandas, xgboost, onnxruntime; print('kit OK')\"" } }
        ]
      },
      "env-intermediate": {
        note: T("python-dotenv comes from your wheelhouse. VS Code and its Python extension install from files in your kit, and the documentation of every installed library is available offline with pydoc.",
                "python-dotenv viene de tu wheelhouse. VS Code y su extensión de Python se instalan desde archivos de tu kit, y la documentación de cada librería instalada está disponible sin conexión con pydoc."),
        steps: [
          { t: T("Install the Python extension from the .vsix files (all three).", "Instala la extensión de Python desde los archivos .vsix (los tres)."), k: "sh",
            code: { win: R`Get-ChildItem E:\kit\*.vsix | ForEach-Object { code --install-extension $_.FullName }`, unix: "for f in {{USB}}/kit/*.vsix; do code --install-extension \"$f\"; done" } },
          { t: T("Read the docs of any installed package in your browser, offline.", "Lee la documentación de cualquier paquete instalado en tu navegador, sin conexión."), k: "sh",
            code: "uv run python -m pydoc -b" }
        ]
      },
      "env-expert": {
        note: T("GitHub Actions runs only after you push, so CI checks arrive with your next connection; run `uv run ruff check .` and `uv run pytest` yourself before every commit. Docker images can travel on the USB drive. The image runs Linux, so it needs a Linux wheelhouse.",
                "GitHub Actions solo corre después de hacer push, así que la CI llega con tu próxima conexión; ejecuta `uv run ruff check .` y `uv run pytest` antes de cada commit. Las imágenes Docker pueden viajar en la USB. La imagen usa Linux, así que necesita un wheelhouse de Linux."),
        steps: [
          { t: T("On a connected computer: save the base images to a file.", "En una computadora con conexión: guarda las imágenes base en un archivo."), k: "sh",
            code: { win: R`docker pull python:3.12-slim
docker pull ghcr.io/astral-sh/uv:latest
docker save python:3.12-slim ghcr.io/astral-sh/uv:latest -o E:\kit\images.tar`, unix: "docker pull python:3.12-slim\ndocker pull ghcr.io/astral-sh/uv:latest\ndocker save python:3.12-slim ghcr.io/astral-sh/uv:latest -o {{USB}}/kit/images.tar" } },
          { t: T("Offline: load them, and add the Linux wheelhouse to the Dockerfile (after WORKDIR).", "Sin conexión: cárgalas y añade el wheelhouse de Linux al Dockerfile (después de WORKDIR)."), k: "Dockerfile",
            code: "COPY wheelhouse-linux /wheelhouse\nENV UV_OFFLINE=1 UV_NO_INDEX=1 UV_FIND_LINKS=/wheelhouse" },
          { t: T("Build without internet.", "Construye sin internet."), k: "sh",
            code: { win: R`docker load -i E:\kit\images.tar
docker build -t {{PROJ}} .`, unix: "docker load -i {{USB}}/kit/images.tar\ndocker build -t {{PROJ}} ." } }
        ]
      },
      "data-basic": {
        note: T("Download the data once, wherever you have a connection, and work from the saved file. The full 1991–2024 daily series for one city is one small request. Make the downloader retry and never leave half-written files, so a dropped connection does not mean starting over.",
                "Descarga los datos una vez, donde tengas conexión, y trabaja desde el archivo guardado. La serie diaria completa 1991–2024 de una ciudad es una sola petición pequeña. Haz que el descargador reintente y nunca deje archivos a medias, para que un corte no te obligue a empezar de nuevo."),
        steps: [
          { t: T("Add a small network helper with retries and a “download once” guard; use get_json() in download.py instead of requests.get.", "Añade un pequeño módulo de red con reintentos y una protección de “descargar una vez”; usa get_json() en download.py en lugar de requests.get."), k: "src/{{PKG}}/data/net.py",
            code: "import time\nfrom pathlib import Path\n\nimport requests\n\n\ndef get_json(url: str, params: dict, tries: int = 5, timeout: int = 120) -> dict:\n    \"\"\"GET with retries: waits 2, 4, 8, 16 s between attempts.\"\"\"\n    for attempt in range(1, tries + 1):\n        try:\n            r = requests.get(url, params=params, timeout=timeout)\n            r.raise_for_status()\n            return r.json()\n        except requests.RequestException as err:\n            if attempt == tries:\n                raise\n            print(f\"attempt {attempt} failed ({err}); retrying\")\n            time.sleep(2 ** attempt)\n\n\ndef save_once(path: Path, make_df) -> Path:\n    \"\"\"Call make_df() only if `path` does not exist; write via a .part file.\"\"\"\n    if path.exists():\n        print(\"already downloaded:\", path)\n        return path\n    path.parent.mkdir(parents=True, exist_ok=True)\n    tmp = path.with_suffix(\".part\")\n    make_df().to_csv(tmp)\n    tmp.replace(path)          # appears only when complete\n    return path" },
          { t: T("Share the file: whoever downloads it copies it to the USB drive, and everyone else copies it into data/raw.", "Comparte el archivo: quien lo descarga lo copia a la USB y los demás lo copian a data/raw."), k: "sh",
            code: { win: R`New-Item -ItemType Directory -Force data\raw
Copy-Item E:\kit\data\daily.csv data\raw\daily.csv`, unix: "mkdir -p data/raw\ncp {{USB}}/kit/data/daily.csv data/raw/" } }
        ]
      },
      "data-intermediate": {
        note: T("ERA5 requests wait in a queue and hourly files are large. On a limited connection, ask for daily statistics instead of hourly values (24 times smaller), only the variables and area you need, one month per request, and let it run overnight. If the class shares one connection, one person downloads and copies the files to everyone.",
                "Las peticiones de ERA5 esperan en cola y los archivos horarios son grandes. Con conexión limitada, pide estadísticas diarias en vez de valores horarios (24 veces menos), solo las variables y la zona que necesitas, un mes por petición, y déjalo correr de noche. Si la clase comparte una conexión, una persona descarga y copia los archivos a todos."),
        steps: [
          { t: T("Daily maximum temperature, one month. Generate the exact request in the dataset's Download tab on the CDS website: the form writes the code for you.", "Temperatura máxima diaria, un mes. Genera la petición exacta en la pestaña Download del dataset en la web del CDS: el formulario escribe el código por ti."), k: "py",
            code: "client.retrieve(\n    \"derived-era5-single-levels-daily-statistics\",\n    {\n        \"product_type\": \"reanalysis\",\n        \"variable\": [\"2m_temperature\"],\n        \"year\": \"2023\",\n        \"month\": [\"07\"],\n        \"day\": [f\"{d:02d}\" for d in range(1, 32)],\n        \"daily_statistic\": \"daily_maximum\",\n        \"time_zone\": \"utc+00:00\",\n        \"frequency\": \"1_hourly\",\n        \"area\": [44, -10, 35, 5],\n    },\n    \"data/raw/era5_tmax_2023_07.nc\",\n)" }
        ]
      },
      "data-advanced": {
        note: T("Catalogues are downloaded as files (CSV or Excel) from their websites: EM-DAT, NOAA Storm Events, IBTrACS. Download each one once, write the download date in the data card and keep the file in the kit.",
                "Los catálogos se descargan como archivos (CSV o Excel) desde sus webs: EM-DAT, NOAA Storm Events, IBTrACS. Descarga cada uno una vez, anota la fecha de descarga en la ficha de datos y guarda el archivo en el kit."),
        steps: []
      },
      "train-expert": {
        note: T("Training a U-Net on a CPU is slow but possible for a small area (for example 64 × 64 cells) and few channels. Install PyTorch only from the kit. Without it, the XGBoost path (Advanced level) fully covers the brief for point prediction.",
                "Entrenar una U-Net en CPU es lento pero posible con una zona pequeña (por ejemplo 64 × 64 celdas) y pocos canales. Instala PyTorch solo desde el kit. Sin él, el camino de XGBoost (nivel Avanzado) cubre por completo el encargo para predicción puntual."),
        steps: []
      },
      "deliver-expert": {
        note: T("Tags and releases reach GitHub only when you push. Until then, deliver on the USB drive: a bundle of the repository plus the model folder with its checksum, so the receiver can verify the file is intact.",
                "Las etiquetas y releases llegan a GitHub solo al hacer push. Mientras tanto, entrega en la USB: un bundle del repositorio más la carpeta del modelo con su checksum, para que quien lo recibe verifique que el archivo está intacto."),
        steps: [
          { t: T("Pack the delivery.", "Empaqueta la entrega."), k: "sh",
            code: { win: R`git tag -a model-rain-v1.0.0 -m "rain-xgb 1.0.0"
git bundle create E:\delivery\{{PROJ}}.bundle --all
Copy-Item models\rain-xgb E:\delivery\ -Recurse
Get-FileHash E:\delivery\rain-xgb\1.0.0\model.onnx -Algorithm SHA256`, unix: "git tag -a model-rain-v1.0.0 -m \"rain-xgb 1.0.0\"\nmkdir -p {{USB}}/delivery\ngit bundle create {{USB}}/delivery/{{PROJ}}.bundle --all\ncp -r models/rain-xgb {{USB}}/delivery/\nsha256sum {{USB}}/delivery/rain-xgb/1.0.0/model.onnx" } },
          { t: T("The receiver compares that hash with the sha256 field in card.json, or simply loads it with ModelManager, which checks it.", "Quien recibe compara ese hash con el campo sha256 de card.json, o simplemente lo carga con ModelManager, que lo verifica.") }
        ]
      }
    }
  };
}
