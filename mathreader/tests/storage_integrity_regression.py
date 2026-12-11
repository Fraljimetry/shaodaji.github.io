"""Check lossless storage of archived regression evidence."""
import gzip, hashlib, json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
for row in json.loads((ROOT / 'regression/storage_manifest.json').read_text(encoding='utf8')):
    path = ROOT / row['path']
    assert not path.exists(), path
    packed = Path(str(path) + '.gz').read_bytes()
    data = gzip.decompress(packed)
    assert len(packed) == row['compressedBytes'], path
    assert len(data) == row['bytes'], path
    assert hashlib.sha256(data).hexdigest() == row['sha256'], path
    if path.suffix == ".json":
        json.loads(data)
    elif path.suffix == ".md":
        data.decode("utf8")
    else:
        raise AssertionError(path)
print('Lossless regression storage verified')
