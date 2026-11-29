KisanDrishti - Rice + Wheat (your own trained model)
1) python prepare_data.py            (edit WHEAT_SRC first)  -> makes dataset_split
2) Zip dataset_split, upload to Google Drive, run KisanDrishti_train.ipynb in Colab
3) Put kisandrishti.keras and labels.json next to app.py
4) Install Python 3.12 + packages (requirements.txt), then run app.py
5) Open http://localhost:5000
