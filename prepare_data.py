# STEP 1 - makes ONE clean folder: D:\krisi_drishti_data\dataset_split\{train,val,test}\<Crop___Disease>
# - WHEAT: your dataset already has train/test(/val) folders, so its own split is kept.
# - RICE: already shrunk earlier into D:\krisi_drishti_data\dataset (no split), so it is split 70/15/15 here.
import os, re, random, shutil
from PIL import Image

# ===== EDIT ONLY THIS LINE: the folder where you unzipped the wheat dataset =====
WHEAT_SRC = r"D:\krisi_drishti_data\kisandrishti-final\app\prepare_data.py"
# =================================================================================
RICE_FLAT = r"D:\krisi_drishti_data\dataset"
DST = r"D:\krisi_drishti_data\dataset_split"
SIZE = 256
SKIP_WORDS = ("aug", "balanced")        # augmented copies are skipped
SPLITS = {"train": "train", "training": "train", "val": "val", "valid": "val",
          "validation": "val", "test": "test", "testing": "test"}
random.seed(42)

def clean(name):
    return "_".join(w.capitalize() for w in re.split(r"[^A-Za-z0-9]+", name) if w)

if os.path.isdir(DST):
    raise SystemExit("Folder dataset_split already exists. Delete it first, then run again:\n  " + DST)

# ---------- WHEAT (keeps the dataset's own split) ----------
counts, skipped_dirs, no_split = {}, set(), set()
for folder, dirs, files in os.walk(WHEAT_SRC):
    imgs = [f for f in files if f.lower().endswith((".jpg", ".jpeg", ".png"))]
    if not imgs:
        continue
    rel = os.path.relpath(folder, WHEAT_SRC)
    parts = rel.replace("\\", "/").split("/")
    low = [p.lower() for p in parts]
    if any(w in p for p in low for w in SKIP_WORDS):
        skipped_dirs.add(rel); continue
    split = next((SPLITS[p] for p in low if p in SPLITS), None)
    cls_name = next((p for p in reversed(parts) if p.lower() not in SPLITS), None)
    if split is None or cls_name is None:
        no_split.add(rel); continue
    cls = "Wheat___" + clean(cls_name)
    out = os.path.join(DST, split, cls)
    os.makedirs(out, exist_ok=True)
    for f in imgs:
        try:
            img = Image.open(os.path.join(folder, f)).convert("RGB")
            img.thumbnail((SIZE, SIZE))
            k = (split, cls)
            counts[k] = counts.get(k, 0) + 1
            img.save(os.path.join(out, f"wheat_{split}_{counts[k]:05d}.jpg"), quality=90)
        except Exception as e:
            print("skipped", f, e)

# if the wheat dataset had no validation folder, take 15% of train
wheat_classes = sorted({c for (s, c) in counts})
for cls in wheat_classes:
    vdir = os.path.join(DST, "val", cls)
    if not os.path.isdir(vdir) or not os.listdir(vdir):
        tdir = os.path.join(DST, "train", cls)
        files = sorted(os.listdir(tdir)); random.shuffle(files)
        os.makedirs(vdir, exist_ok=True)
        for f in files[: max(1, int(len(files) * 0.15))]:
            shutil.move(os.path.join(tdir, f), os.path.join(vdir, f))

# ---------- RICE (we split it ourselves) ----------
for cls in sorted(os.listdir(RICE_FLAT)):
    src = os.path.join(RICE_FLAT, cls)
    if not (os.path.isdir(src) and cls.startswith("Rice___")):
        continue
    files = sorted(f for f in os.listdir(src) if f.lower().endswith(".jpg"))
    random.shuffle(files)
    n = len(files); a = int(n * 0.70); b = a + int(n * 0.15)
    for split, items in (("train", files[:a]), ("val", files[a:b]), ("test", files[b:])):
        out = os.path.join(DST, split, cls)
        os.makedirs(out, exist_ok=True)
        for f in items:
            shutil.copy2(os.path.join(src, f), os.path.join(out, f))

# ---------- REPORT ----------
print("\nCLASS            train   val   test")
all_cls = sorted(os.listdir(os.path.join(DST, "train")))
problem = False
for c in all_cls:
    row = []
    for s in ("train", "val", "test"):
        p = os.path.join(DST, s, c)
        row.append(len(os.listdir(p)) if os.path.isdir(p) else 0)
    flag = "   <-- PROBLEM: empty split" if 0 in row else ""
    problem = problem or bool(flag)
    print(f"{c:40s} {row[0]:5d} {row[1]:5d} {row[2]:5d}{flag}")
if skipped_dirs:
    print("\nSkipped (augmented copies):", len(skipped_dirs), "folders")
if no_split:
    print("\nSKIPPED - no train/val/test word in the path (check these):")
    for u in sorted(no_split): print("  ", u)
print("\nREADY. Now zip the folder dataset_split." if not problem else "\nFix the PROBLEM lines first.")
