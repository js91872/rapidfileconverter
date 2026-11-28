from flask import Flask, jsonify
from werkzeug.exceptions import RequestEntityTooLarge

from color_backend import color_api
from other_api import other_api

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 36 * 1024 * 1024
app.register_blueprint(color_api)
app.register_blueprint(other_api)

@app.errorhandler(RequestEntityTooLarge)
def request_too_large(error):
    return jsonify(error="This upload exceeds the server limit."), 413
