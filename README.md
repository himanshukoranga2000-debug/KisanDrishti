<div align="center">

# 🌾 KisanDrishti

### किसान दृष्टि — *a farmer's eye for healthy crops*

**Snap a sick leaf → get the disease, the cause, the dose and the natural remedy.**

![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Backend-Flask-000000?logo=flask&logoColor=white)
![scikit-learn](https://img.shields.io/badge/ML-scikit--learn-F7931E?logo=scikitlearn&logoColor=white)
![JavaScript](https://img.shields.io/badge/Frontend-HTML%20·%20CSS%20·%20JS-E3A626)
![Languages](https://img.shields.io/badge/Language-English%20%7C%20हिन्दी-1F4D2E)
![Status](https://img.shields.io/badge/Status-College%20project-2D7A45)

[🚀 Quick start](#-quick-start) · [🧠 How it works](#-how-it-works) · [🗂️ Dataset](#️-dataset) · [🔌 API](#-api) · [🗺️ Roadmap](#️-roadmap)

</div>

---

<!-- OPTIONAL BANNER: upload banner.png to a docs folder and remove the comment marks below
<p align="center"><img src="docs/banner.png" alt="KisanDrishti banner" width="100%"></p>
-->

## ✨ At a glance

| 🌱 Crops | 🦠 Classes | 🖼️ Images | 🌦️ Seasons | 🗣️ Languages | 💻 Hardware |
|:---:|:---:|:---:|:---:|:---:|:---:|
| Rice, Wheat | 9 | 3,526 | 5 | English, हिन्दी | Laptop, no GPU |

## 🎯 Why this project
Crop diseases spread fast, and a farmer often cannot reach an agriculture expert in time. Most apps stop at a disease name, are English only, or need a paid service. **KisanDrishti** gives a quick, practical first answer from one leaf photo.

### What you get in every result

| | |
|---|---|
| 🦠 **Disease** | the most likely problem, with a confidence label |
| ⚠️ **Severity** | how serious it usually is |
| 🔍 **Causes & symptoms** | why it happens and what to look for |
| 💧 **Water advice** | how to irrigate while the plant is affected |
| 🧪 **Chemical dose** | active ingredient, dose per litre, spray volume, interval |
| 🌿 **Natural remedies** | low-cost and organic options |
| 🛡️ **Prevention** | how to stop it coming back |

## 🌟 Features
- 🌦️ **Season-aware** — Kharif, Rabi, Zaid, Sadabahar or Unknown; the crop list changes with the season.
- 🔎 **Searchable crop list** in English and Hindi, plus an *"I don't know the crop"* option.
- 📷 **Gallery or phone camera**, with the photo resized in the browser before upload.
- 🙋 **Honest answers** — an unclear photo gets *"not sure"* or *"not a crop photo"* instead of a wrong guess, and an unknown crop gets a clear note.
- 📊 **Top-3 predictions** and the model's **test accuracy** shown with each result.
- 🗃️ **Records saved** (photo and prediction) in `data/` for later study.
- 🌗 **Light and dark mode**, mobile friendly.
- 🆓 **No paid API** — everything runs on your own computer.

## 🧠 How it works

```mermaid
flowchart LR
  A(["👩‍🌾 Farmer<br/>season + crop + leaf photo"]) --> B["🖥️ Browser<br/>resizes the photo"]
  B -->|"POST /api/analyze"| C["⚙️ Flask server"]
  C --> D["🎨 features.py<br/>colour + texture numbers"]
  D --> E["🤖 Trained model"]
  E --> F{"Confident?"}
  F -- "no" --> G["🙋 Not sure /<br/>not a crop photo"]
  F -- "yes" --> H["📚 remedies.json"]
  H --> I(["✅ Result page"])
  style A fill:#e8f3e8,stroke:#1f4d2e
  style I fill:#e8f3e8,stroke:#1f4d2e
  style E fill:#fff3d6,stroke:#e3a626
```

### The model
| Step | What happens |
|---|---|
| 🎨 **Features** (`features.py`) | HSV colour histograms, a 4×4 colour layout, local-binary-pattern texture, edge strength, RGB mean and spread — about 150 numbers per photo |
| 🏁 **Models compared** (`train_local.py`) | Logistic Regression · SVM (RBF kernel) · Random Forest, all class-balanced |
| 🏆 **Selection** | best model on the **validation** set; the **test** set is then used **once** for the final score |
| 🚦 **Decision rules** (`app.py`) | confidence < 0.25 → *not a crop photo*; < 0.45 → *not sure*; otherwise the remedy is looked up in `remedies.json` |

> [!NOTE]
> A deep-learning version (MobileNetV2 transfer learning) is included as a Google Colab notebook and is the planned next step. See the [roadmap](#️-roadmap).

## 🗂️ Dataset

Only **original** photographs are used. The wheat dataset ships a ready-made split, but it was made from *augmented* copies, so the same photo could land in both train and test and inflate the score. Every class was therefore split at random into **70% train · 15% validation · 15% test**.

<details>
<summary><b>📋 Images per class (click to open)</b></summary>

| Crop | Class | Train | Val | Test | Total |
|---|---|---:|---:|---:|---:|
| 🌾 Rice | Bacterial Leaf Blight | 183 | 39 | 40 | 262 |
| 🌾 Rice | Blast | 414 | 88 | 90 | 592 |
| 🌾 Rice | Healthy | 539 | 115 | 117 | 771 |
| 🌾 Rice | Tungro | 208 | 44 | 46 | 298 |
| 🌿 Wheat | Black Point | 212 | 45 | 46 | 303 |
| 🌿 Wheat | Fusarium Foot Rot | 175 | 37 | 38 | 250 |
| 🌿 Wheat | Healthy Leaf | 175 | 37 | 38 | 250 |
| 🌿 Wheat | Leaf Blight | 280 | 60 | 60 | 400 |
| 🌿 Wheat | Wheat Blast | 280 | 60 | 60 | 400 |
| | **Total** | **2,466** | **525** | **535** | **3,526** |

</details>

**Sources** (public, on Mendeley Data)
- *Rice Leaf and Crop Disease Detection Dataset* — doi:10.17632/g7tcwvshff.1 (CC BY 4.0). The unlabeled `Rice` folder (585 images) was left out.
- *Disease Dataset of Wheat: Original, Augmented, and Balanced for Deep Learning* — field images from Bangladesh. <!-- TODO: add authors, DOI and licence from the dataset page -->

The data is **not** stored in this repository. Download it from the sources above and prepare it as shown in the quick start.

## 🚀 Quick start

> **You need:** Python 3.12 (tested) and a modern browser. About 1 GB of free disk space for the libraries.

### 1️⃣ Install
```bash
git clone <your-repo-url>
cd kisandrishti

# Windows (environment on D: to save C: space)
python -m venv D:\kd_env
D:\kd_env\Scripts\python.exe -m pip install --no-cache-dir -r requirements.txt

# macOS / Linux
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
```

### 2️⃣ Prepare the data
Keep the **original** images only, one folder per class named `Crop___Disease` (three underscores), inside `train`, `val` and `test`. Photos can be shrunk to 256 px on the longest side to keep the folder small.
```
dataset_split/
├── train/   Rice___Blast/  Rice___Healthy/  Wheat___Leaf_Blight/ ...
├── val/     (same classes)
└── test/    (same classes)
```

### 3️⃣ Train *(a few minutes, no GPU)*
```bash
python train_local.py "path/to/dataset_split"      # Windows: double-click 1_train.bat
```
It prints each model's validation score, picks the best, runs the test set once and writes `model.joblib`, `metrics.json` and `confusion_matrix.png`.

### 4️⃣ Run
```bash
python app.py                                       # Windows: double-click 2_run.bat
```
Open **http://localhost:5000** → press *Enter* → choose a season and crop → upload a leaf photo → *Check disease*.

> [!IMPORTANT]
> If `model.joblib` is missing, the app shows a red **DEMO MODE: sample result** banner. That is only a screen preview — **not** a prediction.

## 🗃️ Project structure

<details>
<summary><b>📁 Files and folders (click to open)</b></summary>

```
kisandrishti/
├── app.py              # Flask backend: loads the model, applies the rules, returns JSON
├── features.py         # turns a photo into numbers (colour + texture)
├── train_local.py      # trains and evaluates the models on your own computer
├── remedies.json       # causes, water, chemical dose, natural remedies, prevention
├── project.html        # the web page
├── style.css           # styling (light/dark mode, mobile friendly)
├── script.js           # season/crop selection, upload, result display, Hindi/English
├── requirements.txt
├── 1_train.bat         # Windows: train the model
├── 2_run.bat           # Windows: start the website
├── notebooks/
│   └── KisanDrishti_train.ipynb    # optional: MobileNetV2 training on Colab
│
│   # created when you run the project (do not commit):
├── model.joblib        # trained model
├── metrics.json        # validation and test scores
├── confusion_matrix.png
└── data/               # saved photos and records.json
```
</details>

## 🔌 API

<details>
<summary><b>POST /api/analyze (click to open)</b></summary>

**Request**
```json
{ "image": "<base64 JPEG>", "season": "kharif", "crop": "Rice", "lang": "en", "identify": false }
```

**Reply** (shortened; values are illustrative)
```json
{
  "is_crop": true,
  "crop": "Rice",
  "problem": "Rice Blast",
  "confidence": "high",
  "severity": "high",
  "causes": ["..."],
  "water": "...",
  "chemical": [{ "name": "...", "dose": "...", "spray_volume": "...", "interval": "...", "caution": "..." }],
  "natural": ["..."],
  "prevention": ["..."],
  "top3": [{ "class": "Rice___Blast", "probability": 0.62 }],
  "engine_note": "Model: Random Forest, trained on your dataset. Test accuracy ..."
}
```
Other routes: `GET /` (page), `GET /style.css`, `GET /script.js`.
</details>

## 📈 Results

<!-- TODO: fill these after running train_local.py (see metrics.json and the printed report). -->

| Model | Validation accuracy |
|---|---:|
| Logistic Regression | _fill_ |
| SVM (RBF kernel) | _fill_ |
| Random Forest | _fill_ |

🏆 **Test accuracy (chosen model, test set used once):** _fill_

<!-- After training, upload confusion_matrix.png and remove the comment marks:
<p align="center"><img src="confusion_matrix.png" alt="Confusion matrix" width="60%"></p>
-->

Per-class precision, recall and F1 are written to `metrics.json`.

<!-- OPTIONAL SCREENSHOTS: upload 3 images to docs/ and remove the comment marks
## 📸 Screenshots
| Welcome | Season and crop | Result |
|:---:|:---:|:---:|
| <img src="docs/home.png" width="250"> | <img src="docs/select.png" width="250"> | <img src="docs/result.png" width="250"> |
-->

## ⚠️ Limitations and disclaimer

- 🌾 **Two crops only** — 4 rice and 5 wheat classes. For other crops the app says so.
- 📷 **Dataset photos are cleaner than field photos.** Accuracy on real phone photos taken in a field will usually be lower than the test score — test with your own photographs before relying on it.
- 🔢 **Small classes** (about 250–400 images each) make some results less reliable.
- 🌍 **Wheat images come from Bangladesh**; leaf appearance can differ by region and variety.

> [!WARNING]
> **Not a laboratory test.** The doses in `remedies.json` are typical label doses from general guidance and have **not** been verified by an expert. Always confirm with your local Krishi Vigyan Kendra or agriculture officer, and follow the product label, before spraying anything.

## 🗺️ Roadmap

- [ ] 🧠 Train the MobileNetV2 CNN (`notebooks/KisanDrishti_train.ipynb`) and compare it with the baseline
- [ ] 🌱 Add more crops — sugarcane, cotton, maize, brinjal, mango, banana …
- [ ] 📷 Collect field photos to improve real-world accuracy
- [ ] 👩‍🔬 Expert review of the remedy table, and Hindi text for remedies
- [ ] 👍 *"Was this correct?"* feedback button to collect expert-confirmed labels
- [ ] 📱 TensorFlow Lite model for offline use on phones
- [ ] 🎙️ Voice input and output · 🗺️ outbreak map by district

## 👥 Team

| Name | Roll no. | Role |
|---|---|---|
| _Name 1_ | _Roll no._ | _e.g. data and model_ |
| _Name 2_ | _Roll no._ | _e.g. backend and web_ |

🎓 **Guide:** _Name, designation_ — Department of Computer Science and Engineering, Graphic Era Hill University, Haldwani.

## 🙏 Acknowledgements and licence

- Datasets: the authors of the rice and wheat leaf-disease datasets on Mendeley Data (see [Dataset](#️-dataset)).
- Built with Python, Flask, scikit-learn, NumPy, Pillow and plain HTML, CSS and JavaScript.
- Code licence: <!-- TODO: choose one, for example MIT, and add a LICENSE file -->. Dataset licences stay with their authors.

<div align="center">

**Made with 🌱 for farmers**

</div>
