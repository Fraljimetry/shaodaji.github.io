"""Published JSON Schema regression. Requires jsonschema (Draft 2020-12)."""
from copy import deepcopy
import json
from pathlib import Path
from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parents[1]
load = lambda name: json.loads((ROOT / name).read_text(encoding='utf-8'))
schema = load('docs/schemas/project-v1.schema.json')
Draft202012Validator.check_schema(schema)
validator = Draft202012Validator(schema)
minimal = load('examples/ai-project-minimal.json')
for name in ('examples/ai-project-minimal.json', 'examples/ai-project-reference.json'):
    validator.validate(load(name))
    print('Valid:', name)
for key, value in [('step', 0), ('visible', 'yes'), ('name', 'SIN'), ('xy', [0]), ('playMode', 'invalid')]:
    project = deepcopy(minimal)
    project['algebra']['sliders'][0][key] = value
    assert not validator.is_valid(project), key
project = deepcopy(minimal)
del project['algebra']['sliders'][0]['value']
assert not validator.is_valid(project)
project = deepcopy(minimal)
project['settings']['plot3dEnabled'] = True
del project['scene3d']
assert not validator.is_valid(project)
project = deepcopy(minimal)
project['scene3d']['options']['fixRegion'] = True
assert not validator.is_valid(project)
print('8 invalid fixtures correctly rejected')
