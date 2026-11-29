import base64, io, json, os
import numpy as np
from flask import Flask, request, jsonify, send_from_directory
from PIL import Image
import tensorflow as tf

HERE = os.path.dirname(os.path.abspath(__file__))
app = Flask(__name__, static_folder=HERE, static_url_path='')

model = tf.keras.models.load_model(os.path.join(HERE, 'kisandrishti.keras'))
labels = json.load(open(os.path.join(HERE, 'labels.json'), encoding='utf-8'))
try:
    remedies = json.load(open(os.path.join(HERE, 'remedies.json'), encoding='utf-8'))
except Exception:
    remedies = {}

FIELDS = ['symptoms', 'causes', 'water', 'chemical', 'natural', 'prevention',
          'scientific_name', 'plant_info', 'season_note', 'severity']

def find_remedy(label, disease, lang):
    for k in (label, disease, disease.replace('_', ' ')):
        if k in remedies and isinstance(remedies[k], dict):
            r = remedies[k]
            if isinstance(r.get(lang), dict):
                r = {**r, **r[lang]}
            return r
    return {}

@app.route('/')
def home():
    return send_from_directory(HERE, 'project.html')

@app.route('/api/analyze', methods=['POST'])
def analyze():
    try:
        d = request.get_json(force=True)
        raw = base64.b64decode(d['image'])
        lang = d.get('lang', 'en')
        img = Image.open(io.BytesIO(raw)).convert('RGB').resize((224, 224))
        a = np.array(img, dtype='float32')
        x = np.expand_dims(a, 0)
        p = model.predict(x, verbose=0)[0]
        i = int(p.argmax())
        conf = float(p[i])
        r, g, b = a[..., 0], a[..., 1], a[..., 2]
        green = float(np.mean((g > r * 0.95) & (g > b * 1.05)))
        if conf < 0.75 or green < 0.2:
            return jsonify({'is_crop': False})
        label = labels[i]
        crop, disease = label.split('___')
        healthy = 'healthy' in disease.lower()
        rem = find_remedy(label, disease, lang)
        res = {
            'is_crop': True,
            'healthy': healthy,
            'crop': crop,
            'problem': disease.replace('_', ' '),
            'confidence': 'high' if conf >= 0.8 else 'medium' if conf >= 0.55 else 'low',
            'severity': 'none' if healthy else rem.get('severity', 'medium'),
        }
        for f in FIELDS:
            if f in rem and f not in res or (f in rem and f == 'severity' and not healthy):
                res[f] = rem[f]
        return jsonify(res)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=False, port=5000)