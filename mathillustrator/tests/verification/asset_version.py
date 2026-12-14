#!/usr/bin/env python3
"""Derive one deterministic release URL token from shipped runtime content.

Default is read-only validation; --write explicitly refreshes URLs. No build
step or runtime dependency is introduced. Run before packaging changed assets.
"""
import argparse
import hashlib
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2]
MODULE = re.compile(r'''(\b(?:from\s*|import\s*(?:\(\s*)?)["']\.[^"'?]+\.mjs)(?:\?[^"'\s]+)?(?=["'])''')
HTML = re.compile(r'''(<(?:script|link)\b[^>]*?\b(?:src|href)=["'])([^"'?#]+\.(?:mjs|js|css))(?:\?[^"'#]*)?(?=["'])''', re.I)
NAV = re.compile(r'''(["'](?:expression|geometry|properties)-reference\.html)\?v=[^#"']+(?=#)''')


def runtime_files(root):
    paths = [*root.glob('*.html'), *root.glob('*.css'), *root.glob('src/**/*.mjs'),
             *root.glob('docs/**/*.html'), *root.glob('docs/**/*.js'), *root.glob('docs/**/*.css'),
             *root.glob('vendor/**/*.js'), *root.glob('assets/**/*'), *root.glob('examples/*.json')]
    return sorted({p for p in paths if p.is_file()}, key=lambda p: p.relative_to(root).as_posix())


def rewrite(path, data, token, root):
    if path.suffix == '.mjs' and path.is_relative_to(root / 'src'):
        def module_url(m):
            relative = re.search(r"[\"'](\.[^\"']+)$", m[1]).group(1)
            target = (path.parent / relative).resolve()
            if not target.is_relative_to(root.resolve()) or not target.is_file():
                raise ValueError(f'{path.relative_to(root)}: missing or unsafe module {relative}')
            return m[1] + '?cut=' + token
        data = MODULE.sub(module_url, data)
        data = NAV.sub(lambda m: m[1] + '?v=' + token, data)
    elif path.suffix == '.html':
        def html_url(m):
            if re.match(r'^(?:[a-z]+:|//|/)', m[2], re.I):
                return m[0]
            target = (path.parent / m[2]).resolve()
            if not target.is_relative_to(root.resolve()):
                return m[0]
            if not target.is_file():
                raise ValueError(f'{path.relative_to(root)}: missing asset {m[2]}')
            return m[1] + m[2] + '?cut=' + token
        data = HTML.sub(html_url, data)
    return data


def plan(root=ROOT):
    digest = hashlib.sha256()
    sources = {}
    for path in runtime_files(root):
        raw = path.read_bytes()
        editable = path.suffix == '.html' or (path.suffix == '.mjs' and path.is_relative_to(root / 'src'))
        if editable:
            # Preserve original newline conventions; canonicalize only managed URLs.
            text = raw.decode('utf8')
            normalized = rewrite(path, text, 'RELEASE', root).encode('utf8')
            sources[path] = text
        else:
            normalized = raw
        digest.update(path.relative_to(root).as_posix().encode('utf8') + b'\0')
        digest.update(hashlib.sha256(normalized).digest())
    # Retain round+digits compatibility with existing startup checks.
    token = 'round' + str(int.from_bytes(digest.digest()[:12], 'big'))
    changes = {p: updated for p, old in sources.items() if (updated := rewrite(p, old, token, root)) != old}
    return token, changes


def release_manifest(root=ROOT):
    token, changes = plan(root)
    if changes:
        raise ValueError('Asset URLs are stale; refresh them before generating the manifest')
    return {'schemaVersion': 1, 'release': token, 'files': {
        p.relative_to(root).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest()
        for p in runtime_files(root)}}


def manifest_text(root=ROOT):
    return json.dumps(release_manifest(root), indent=2, sort_keys=True) + '\n'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    token, changes = plan()
    print(f'Asset version: {token}; stale files: {len(changes)}')
    if args.write:
        for path, data in changes.items():
            path.write_bytes(data.encode('utf8'))
    elif changes:
        for path in changes:
            print(path.relative_to(ROOT))
        print('Run python tests/verification/asset_version.py --write before packaging.')
        return 1
    manifest = ROOT / 'release-manifest.json'
    expected = manifest_text()
    if args.write:
        manifest.write_bytes(expected.encode('utf8'))
    elif not manifest.is_file() or manifest.read_bytes() != expected.encode('utf8'):
        print('Missing or stale release-manifest.json; run asset_version.py --write.')
        return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
