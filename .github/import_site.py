from concurrent.futures import ThreadPoolExecutor
import hashlib
from pathlib import Path
from time import sleep
from urllib.request import urlopen

base = "https://pikachu-english-danang.awakecube3.chatgpt.site/"
import tarfile, base64, io
parts = sorted(Path(".github").glob("pages-*.b64"))
with tarfile.open(fileobj=io.BytesIO(base64.b64decode("".join(p.read_text() for p in parts))), mode="r:gz") as archive:
    pages = {p.name: archive.extractfile(p).read() for p in archive if p.isfile()}
def copy_file(line):
    checksum, name = line.split("  ", 1)
    path = Path(name)
    assert not path.is_absolute() and not any(part.startswith(".") for part in path.parts)
    if path.exists():
        raise ValueError(name)
    for attempt in range(4):
        try:
            if name.endswith(".html"):
                data = pages[name]
            else:
                with urlopen(base + name, timeout=40) as response:
                    data = response.read()
            if hashlib.sha256(data).hexdigest() != checksum:
                raise ValueError(f"Checksum mismatch for {name}, size {len(data)}")
            if name in ("lop1.html", "effects.js"):
                data = data.replace(b"'mew-", b"'pikachu-mew-")
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
            return
        except Exception as exc:
            if attempt == 3:
                print(name, exc, flush=True)
                raise
            sleep(2 ** attempt)
items = Path(".github/site.sha256").read_text().splitlines()
assert len(items) == 1893
for page in sorted(pages):
    entry = next(row for row in items if row.endswith("  " + page))
    copy_file(entry)
    items.remove(entry)
copy_file(items.pop(0))
print("First file verified", flush=True)
with ThreadPoolExecutor(6) as pool:
    for i, _ in enumerate(pool.map(copy_file, items), 2):
        if i % 100 == 0:
            print(i, "files verified", flush=True)
print("All files verified")

for part in parts:
    part.unlink()
