# 🌾 KisanDrishti — Crop Disease Detection for Farmers

> **किसान दृष्टि** — Take a photo of a sick rice or wheat leaf, choose the crop season, and get the likely disease with causes, water advice, chemical dose, natural remedies and prevention steps, in English and Hindi.

![Python](https://img.shields.io/badge/Python-3.12-blue) ![Flask](https://img.shields.io/badge/Backend-Flask-lightgrey) ![scikit--learn](https://img.shields.io/badge/ML-scikit--learn-orange) ![Status](https://img.shields.io/badge/Status-College%20project-green)

<!-- TODO: add 2-3 screenshots here, for example:
![Home](docs/home.png) ![Result](docs/result.png) -->

---

## Table of contents
1. [Why this project](#why-this-project)
2. [Features](#features)
3. [How it works](#how-it-works)
4. [Dataset](#dataset)
5. [Model](#model)
6. [Project structure](#project-structure)
7. [Getting started](#getting-started)
8. [API](#api)
9. [Results](#results)
10. [Limitations and disclaimer](#limitations-and-disclaimer)
11. [Roadmap](#roadmap)
12. [Team](#team)
13. [Acknowledgements and licence](#acknowledgements-and-licence)

---

## Why this project
Crop diseases spread fast, and a farmer often cannot reach an agriculture expert in time. Most apps stop at a disease name, are English only, or need a paid service. KisanDrishti gives a quick, practical first answer from one leaf photo: what the problem probably is, why it happens, how much water to give, which spray and dose are commonly used, and what natural options exist.

## Features
- **Season-aware:** Kharif, Rabi, Zaid, Sadabahar or Unknown; the crop list changes with the season.
- **Searchable crop list** in English and Hindi, plus an "I don't know the crop" option.
- **Photo from gallery or phone camera**, resized in the browser before upload.
- **Disease result** with confidence, severity, causes, symptoms, water advice, chemical dose, natural remedies and prevention.
- **Honest answers:** an unclear photo gets "not sure" or "not a crop photo" instead of a wrong guess, and a crop the model does not know gets a clear note.
- **Hindi and English** interface (result details are in English for now).
- **Top-3 predictions and test accuracy** shown with each result.
- **Records saved** (photo and prediction) in `data/` for later analysis.
- Works on a laptop with no GPU and no paid API.

## How it works
```mermaid
flowchart LR
  A[Farmer: season, crop, leaf photo] --> B[Browser resizes the photo]
  B -->|POST /api/analyze| C[Flask server]
  C --> D[features.py: colour and texture numbers]
  D --> E[Trained model]
  E --> F{Confidence}
  F -->|too low| G[Not a crop photo / Not sure]
  F -->|enough| H[remedies.json lookup]
  H --> I[Result page]
```

## Dataset
Only **original** photographs are used. The wheat dataset ships a ready-made split, but it was made from *augmented* copies, so the same photo could sit in both train and test and inflate the score. Instead, every class was split at random into **70% train / 15% validation / 15% test**.

| Crop | Class | Train | Val | Test | Total |
|---|---|---:|---:|---:|---:|
| Rice | Bacterial Leaf Blight | 183 | 39 | 40 | 262 |
| Rice | Blast | 414 | 88 | 90 | 592 |
| Rice | Healthy | 539 | 115 | 117 | 771 |
| Rice | Tungro | 208 | 44 | 46 | 298 |
| Wheat | Black Point | 212 | 45 | 46 | 303 |
| Wheat | Fusarium Foot Rot | 175 | 37 | 38 | 250 |
| Wheat | Healthy Leaf | 175 | 37 | 38 | 250 |
| Wheat | Leaf Blight | 280 | 60 | 60 | 400 |
| Wheat | Wheat Blast | 280 | 60 | 60 | 400 |
| | **Total** | **2,466** | **525** | **535** | **3,526** |

**Sources** (public, on Mendeley Data):
- *Rice Leaf and Crop Disease Detection Dataset* — doi:10.17632/g7tcwvshff.1 (CC BY 4.0). The unlabeled `Rice` folder (585 images) was left out.
- *Disease Dataset of Wheat: Original, Augmented, and Balanced for Deep Learning* — field images from Bangladesh. <!-- TODO: add authors, DOI and licence from the dataset page -->

The data is not stored in this repository. Download it from the links above, then prepare it as described in [Getting started](#getting-started).

## Model
- **Features** (`features.py`): colour histograms in HSV, a 4×4 colour layout, local-binary-pattern texture, edge strength, and RGB mean and spread. About 150 numbers per photo.
- **Models compared** (`train_local.py`): Logistic Regression, SVM (RBF kernel) and Random Forest, all with class balancing.
- **Selection:** the best model on the **validation** set is chosen; the **test** set is then used **once** to report the final score.
- **Decision rules** (`app.py`): below 0.25 confidence the photo is treated as not a crop photo, below 0.45 the answer is "not sure"; otherwise the remedy is looked up in `remedies.json`.
- A deep-learning version (MobileNetV2 transfer learning) is provided as a notebook for Google Colab and is the planned next step. See [Roadmap](#roadmap).

## Project structure
```
kisandrishti/
├── app.py              # Flask backend: loads the model, applies the rules, returns JSON
├── features.py         # turns a photo into numbers (colour + texture)
├── train_local.py      # trains and evaluates the models on your own computer
├── remedies.json       # causes, water, chemical dose, natural remedies, prevention
├── project.html        # web page
├── style.css           # styling (light and dark mode, mobile friendly)
├── script.js           # season/crop selection, upload, result display, Hindi/English
├── requirements.txt
├── 1_train.bat         # Windows: train the model
├── 2_run.bat           # Windows: start the website
├── notebooks/
│   └── KisanDrishti_train.ipynb   # optional: MobileNetV2 training on Colab
│
│   # created when you run the project (do not commit):
├── model.joblib        # trained model
├── metrics.json        # validation and test scores
├── confusion_matrix.png
└── data/               # saved photos and records.json
```

## Getting started

### Requirements
- Python 3.12 (tested) and a modern browser.
- About 1 GB of free disk space for the libraries. On a nearly full `C:` drive, create the environment on another drive (shown below).

### 1. Install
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

### 2. Prepare the data
Download the two datasets, keep the **original** images only, and arrange them as one folder per class named `Crop___Disease` (three underscores) inside `train`, `val` and `test`:
```
dataset_split/
├── train/  Rice___Blast/  Rice___Healthy/  Wheat___Leaf_Blight/ ...
├── val/    (same classes)
└── test/   (same classes)
```
Photos can be shrunk to 256 px on the longest side to keep the folder small.

### 3. Train
```bash
python train_local.py "path/to/dataset_split"        # Windows: double-click 1_train.bat
```
It prints the validation score of each model, picks the best, runs the test set once, and writes `model.joblib`, `metrics.json` and `confusion_matrix.png`. Training takes a few minutes on an ordinary laptop (no GPU needed).

### 4. Run
```bash
python app.py                                         # Windows: double-click 2_run.bat
```
Open **http://localhost:5000**, press *Enter*, choose a season and crop, upload a leaf photo and press *Check disease*.

> **Demo mode:** if `model.joblib` is missing, the app shows a red *DEMO MODE: sample result* banner. That is only a screen preview, not a prediction.

## API
`POST /api/analyze` (JSON)

```json
{ "image": "<base64 JPEG>", "season": "kharif", "crop": "Rice", "lang": "en", "identify": false }
```

Example reply (shortened; values are illustrative):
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

## Results
<!-- TODO: fill these after running train_local.py (see metrics.json and the printed report). -->

| Model | Validation accuracy |
|---|---:|
| Logistic Regression | _fill_ |
| SVM (RBF kernel) | _fill_ |
| Random Forest | _fill_ |

**Test accuracy (chosen model, test set used once):** _fill_

![Confusion matrix](confusion_matrix.png)

Per-class precision, recall and F1 are in `metrics.json`.

## Limitations and disclaimer
- **Two crops only:** 4 rice and 5 wheat classes. For other crops the app says so.
- **Dataset photos are cleaner than field photos.** Accuracy on real phone photos taken in a field will usually be lower than the test score. Test with your own photographs before relying on it.
- **Small classes** (about 250–400 images each) make some results less reliable.
- **Wheat images come from Bangladesh**; leaf appearance can differ by region and variety.
- **Not a laboratory test.** Doses in `remedies.json` are typical label doses from general guidance and have **not** been verified by an expert. Always confirm with your local Krishi Vigyan Kendra or agriculture officer, and follow the product label, before spraying anything.

## Roadmap
- [ ] Train the MobileNetV2 CNN (`notebooks/KisanDrishti_train.ipynb`) and compare it with the baseline.
- [ ] Add more crops (sugarcane, cotton, maize, brinjal, mango, banana, …) from public datasets.
- [ ] Collect field photos to improve real-world accuracy.
- [ ] Expert review of the remedy table; Hindi text for remedies.
- [ ] "Was this correct?" feedback button to collect expert-confirmed labels.
- [ ] TensorFlow Lite model for offline use on phones.
- [ ] Voice input and output; outbreak map by district.

## Team
| Name | Roll no. | Role |
|---|---|---|
| _Name 1_ | _Roll no._ | _e.g. data and model_ |
| _Name 2_ | _Roll no._ | _e.g. backend and web_ |

Guide: _Name, designation_ — Department of Computer Science and Engineering, Graphic Era Hill University, Haldwani.

## Acknowledgements and licence
- Datasets: the authors of the rice and wheat leaf-disease datasets on Mendeley Data (see [Dataset](#dataset)).
- Built with Python, Flask, scikit-learn, NumPy, Pillow and plain HTML, CSS and JavaScript.
- Code licence: <!-- TODO: choose one, for example MIT, and add a LICENSE file -->. Dataset licences stay with their authors.
