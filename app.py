from pathlib import Path

from flask import Flask, abort, send_from_directory

# Sirve localmente la página ya compilada (la misma que publica GitHub Pages).
RAIZ = Path(__file__).parent

app = Flask(__name__, static_folder=None)


@app.route("/")
def inicio():
    return send_from_directory(RAIZ, "index.html")


@app.route("/<carpeta>/<path:archivo>")
def estaticos(carpeta, archivo):
    if carpeta not in {"assets", "fotos"}:
        abort(404)
    return send_from_directory(RAIZ / carpeta, archivo)


if __name__ == "__main__":
    app.run(debug=True)
