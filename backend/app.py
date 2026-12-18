from flask import Flask, request, jsonify
from names import get_data

app = Flask(__name__)

@app.route('/')
def hello():
    return "HELLO WORLD!"

@app.route('/api', methods=['GET'])
def api():
    data = get_data()

    result = {
        'data': data
    }

    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True,host='0.0.0.0', port=8000)
