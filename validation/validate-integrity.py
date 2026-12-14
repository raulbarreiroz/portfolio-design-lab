import hashlib,json,subprocess
from pathlib import Path
root=Path(__file__).resolve().parent.parent
sha=lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
audit=root/'docs/audits/BDS-AUD-001'
manifest=audit/'manifest.sha256'
entries={}
for line in manifest.read_text().splitlines():
    digest,name=line.split('  ',1)
    p=(audit/name).resolve()
    assert p.is_relative_to(audit) and p.is_file() and name not in entries,name
    assert sha(p)==digest,name
    entries[name]=digest
assert set(entries)=={str(p.relative_to(audit)) for p in audit.rglob('*') if p.is_file() and p!=manifest}
provenance=json.loads((root/'assets/fonts/provenance.json').read_text())
items=provenance['files']+provenance['licenses']
assert len(items)==6 and len({i['destination'] for i in items})==6
for item in items:
    p=(root/item['destination']).resolve()
    assert p.is_relative_to(root/'assets/fonts') and sha(p)==item['sha256'],p
print(json.dumps({'commit':subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),'html_sha256':sha(root/'index.html'),'manifest_entries':len(entries),'assets_verified':len(items)},indent=2))
