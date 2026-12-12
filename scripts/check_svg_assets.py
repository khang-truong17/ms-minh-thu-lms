"""Validate hand-authored mascot variants, scenery and motion assets."""
import json
import math
from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
ART = ROOT / 'public/illustrations/draft/adventure'
CHAR = ROOT / 'public/characters/draft'
FX = ROOT / 'public/illustrations/draft/effects'
BADGES = ROOT / 'public/illustrations/draft/badges'
BADGE_MANIFEST = json.loads((BADGES / 'manifest.json').read_text(encoding='utf-8'))
BADGE_META = {BADGES / item['file']: item for item in BADGE_MANIFEST['assets']}
for alias, target in BADGE_MANIFEST['aliases'].items():
    BADGE_META[BADGES / alias] = BADGE_META[BADGES / target]
CHARACTERS = json.loads((CHAR / 'manifest.json').read_text(encoding='utf-8'))
EFFECTS = json.loads((FX / 'manifest.json').read_text(encoding='utf-8'))
META = {CHAR / item['file']: item for item in CHARACTERS['assets']}
for alias, target in CHARACTERS['aliases'].items():
    META[CHAR / alias] = META[CHAR / target]
SPECS = {
    ART / 'mountain-desktop.svg': ('0 0 1000 700', [(180, 616), (420, 560), (680, 504), (500, 434), (260, 364), (440, 280), (660, 217), (480, 140), (500, 49)]),
    ART / 'mountain-mobile.svg': ('0 0 400 900', [(200, 840), (110, 750), (290, 660), (140, 570), (270, 480), (120, 390), (280, 300), (150, 200), (200, 70)]),
    ART / 'camp.svg': ('10 0 106 114', []),
    ART / 'summit.svg': ('4 0 113 116', []),
    **{path: (item['viewBox'], []) for path, item in META.items()},
    **{FX / item['file']: (item['viewBox'], []) for item in EFFECTS['assets']},
    **{path: ('0 0 120 140', []) for path in BADGE_META},
    FX / 'streak-flame.svg': ('0 0 120 150', []),
}
ALLOWED = set('FFEDB3 F2BD2C 8F6200 EEF1F5 B9C3CF 55606E F6D1B0 C9773A F2803A FFC94A B23A1E FFFFFF FFFDFB FFF2F6 F9DCE7 F6C5D7 E78EAE A64268 8A2E52 493244 6D5267 947489 DED5F4 D7EBFA E8F4FD 1E6091 14456B D2EBDD E6F4EC 2E7D52 1B5E3A FFE0C7 FFF3E0 B25E09 7A3E00'.split())
SVG_NS = 'http://www.w3.org/2000/svg'
SAFE_TAGS = {'svg', 'g', 'rect', 'circle', 'ellipse', 'path', 'polygon', 'polyline', 'line', 'title', 'desc'}


def valid_path(d):
    tokens = re.findall(r'[A-Za-z]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?', d)
    if ''.join(tokens) != re.sub(r'[\s,]', '', d):
        return False
    arities = dict(M=2, L=2, H=1, V=1, C=6, S=4, Q=4, T=2, A=7, Z=0)
    command, count = None, 0
    for token in tokens + ['Z']:
        if token.isalpha():
            if command is not None and ((arities[command] == 0 and count) or (arities[command] and (not count or count % arities[command]))):
                return False
            command, count = token.upper(), 0
            if command not in arities:
                return False
        else:
            if command is None:
                return False
            count += 1
    return bool(tokens) and tokens[0].upper() == 'M'


def validate(data, path):
    errors = []
    if len(data) > 40 * 1024:
        errors.append('size')
    try:
        source = data.decode('utf-8')
        if re.search(r'<!DOCTYPE|<!ENTITY|<\?', source, re.I):
            errors.append('declaration')
        root = ET.fromstring(source)
    except (UnicodeError, ET.ParseError):
        return errors + ['xml']
    expected, stations = SPECS[path]
    if root.tag != '{' + SVG_NS + '}svg':
        errors.append('namespace')
    if root.get('viewBox') != expected:
        errors.append('viewBox')
    if 'data:' in source.lower():
        errors.append('data-url')
    if 'DRAFT' in source.upper():
        errors.append('draft-mark')
    _, _, view_width, view_height = map(float, expected.split())
    ids = {}
    for el in root.iter():
        tag = el.tag.split('}')[-1]
        if tag == 'text':
            errors.append('text')
        if tag == 'path' and not valid_path(el.get('d', '')):
            errors.append('path-data')
        if not el.tag.startswith('{' + SVG_NS + '}') or tag not in SAFE_TAGS:
            errors.append('element')
        if el.get('id'):
            if el.get('id') in ids:
                errors.append('duplicate-id')
            ids[el.get('id')] = el
        if not stations and tag in ('rect', 'circle', 'ellipse'):
            try:
                if tag == 'rect':
                    area = float(el.get('width', '0')) * float(el.get('height', '0'))
                elif tag == 'circle':
                    area = math.pi * float(el.get('r', '0')) ** 2
                else:
                    area = math.pi * float(el.get('rx', '0')) * float(el.get('ry', '0'))
                if not math.isfinite(area) or area >= .8 * view_width * view_height:
                    errors.append('background')
            except ValueError:
                errors.append('geometry')
        for key, value in el.attrib.items():
            key = key.split('}')[-1].lower()
            if key.startswith('on'):
                errors.append('event')
            if key == 'href':
                errors.append('href')
            if key == 'style' or re.search(r'url\s*\(|https?://|data:', value, re.I):
                errors.append('external-or-css')
            if key in ('fill', 'stroke'):
                if value != 'none' and (not re.fullmatch(r'#[0-9a-fA-F]{6}', value) or value[1:].upper() not in ALLOWED):
                    errors.append('color')
    if path.parent == CHAR:
        if root.get('role') != 'img' or not root.get('aria-label', '').strip():
            errors.append('mimi-a11y')
        bow = ids.get('bow')
        knot = None if bow is None else next((el for el in bow if el.tag.endswith('circle')), None)
        meta = META[path]
        try:
            if meta['bowCenter']:
                x, y = meta['bowCenter']
                assert knot is not None and knot.get('fill') == '#E78EAE'
                assert abs(float(knot.get('cx')) - x) <= 12 and abs(float(knot.get('cy')) - y) <= 12
            else:
                assert bow is None and 'gender-detail' in ids
        except (AssertionError, ValueError, TypeError):
            errors.append('variant-accessory')
        if root.get('data-gender') != meta['gender'] or root.get('data-character') != meta['character']:
            errors.append('variant-metadata')
        if meta['pose'] == 'celebration' and 'confetti' not in ids:
            errors.append('confetti')
        if meta['character'] == 'mimi':
            parts = {el.get('data-part') for el in root.iter()}
            if not {'character', 'arm-left', 'arm-right', 'eyes'} <= parts:
                errors.append('motion-parts')
    elif root.get('aria-hidden') != 'true':
        errors.append('decorative-a11y')
    if path.parent == FX and path.name != 'streak-flame.svg' and not any(el.get('data-fx-piece') for el in root.iter()):
        errors.append('effect-parts')
    if path.parent == BADGES:
        meta = BADGE_META[path]
        if root.get('data-badge') != meta['badgeId'] or root.get('data-tier') != meta['tier'] or root.get('data-rank') != str(meta['rank']):
            errors.append('badge-metadata')
        rim = ids.get('tier-rim')
        shape = {'bronze': 'round', 'silver': 'scalloped-12', 'gold': 'sunburst-16'}[meta['tier']]
        if rim is None or rim.get('data-shape') != shape:
            errors.append('badge-tier-shape')
        elif meta['tier'] == 'bronze':
            if not rim.tag.endswith('}circle') or rim.get('r') != '38':
                errors.append('badge-tier-shape')
        elif meta['tier'] == 'silver':
            if not rim.tag.endswith('}path') or rim.get('d', '').count('C') != 12:
                errors.append('badge-tier-shape')
        else:
            if not rim.tag.endswith('}path') or rim.get('d', '').count('L') != 31:
                errors.append('badge-tier-shape')
            if len([el for el in root.iter() if el.get('data-laurel-leaf')]) != 6 or 'crown' not in ids:
                errors.append('badge-gold-ornament')
        if any(el.get('data-tier-mark') for el in root.iter()):
            errors.append('badge-obsolete-mark')
        if root.get('focusable') != 'false':
            errors.append('badge-focusable')
        groups = [el for el in root.iter() if el.tag.endswith('}g')]
        if list(root) != groups or [el.get('id') for el in groups] != ['ribbon', 'medal', 'emblem']:
            errors.append('badge-layers')
        if root.get('stroke-linecap') != 'round' or root.get('stroke-linejoin') != 'round':
            errors.append('badge-rounded')
        for el in root.iter():
            try:
                if 'stroke-width' in el.attrib and float(el.get('stroke-width')) < 2.5:
                    errors.append('badge-stroke')
            except ValueError:
                errors.append('badge-stroke')
    if path.name == 'streak-flame.svg':
        if [el.get('id') for el in root] != ['flame-outer', 'flame-mid', 'flame-core', 'embers'] or any(not el.tag.endswith('}g') for el in root):
            errors.append('flame-layers')
        if root.get('data-origin') != '60 140' or root.get('focusable') != 'false':
            errors.append('flame-origin-a11y')
        expected_fills = {'flame-outer': '#F2803A', 'flame-mid': '#FFC94A', 'flame-core': '#FFEDB3'}
        for group, fill in expected_fills.items():
            layer = ids.get(group)
            if layer is None or len(layer) != 1 or layer[0].get('fill') != fill:
                errors.append('flame-color')
        embers = ids.get('embers')
        if embers is None or len(embers) != 3:
            errors.append('flame-embers')
    if stations:
        if not {'sky', 'range-mid', 'snow', 'hills', 'trail-safe-zone'} <= ids.keys():
            errors.append('layers')
        zone = ids.get('trail-safe-zone')
        try:
            assert zone is not None and float(zone.get('opacity')) == 0
            circles = list(zone)
            assert len(circles) == 9
            for el, (x, y) in zip(circles, stations):
                assert el.tag.endswith('}circle')
                assert abs(float(el.get('cx')) - x) <= 2 and abs(float(el.get('cy')) - y) <= 2
                assert float(el.get('r')) == (48 if 'desktop' in path.name else 40)
        except (AssertionError, TypeError, ValueError):
            errors.append('safe-zone')
    return sorted(set(errors))


def self_test():
    path = CHAR / 'mimi-celebration.svg'
    original = path.read_text(encoding='utf-8')
    _, _, w, h = SPECS[path][0].split()
    cases = {
        'viewBox': original.replace('viewBox=', 'missingBox='),
        'size': original + ' ' * (40 * 1024),
        'script': original.replace('</svg>', '<script/></svg>'),
        'image': original.replace('</svg>', '<image/></svg>'),
        'foreignObject': original.replace('</svg>', '<foreignObject/></svg>'),
        'href': original.replace('<g ', '<g href="https://example.invalid/" ', 1),
        'data': original.replace('<g ', '<g href="data:image/png,AAA" ', 1),
        'event': original.replace('<g ', '<g onload="alert(1)" ', 1),
        'color': original.replace('#493244', '#000000'),
        'draft': original.replace('</svg>', '<desc>DRAFT</desc></svg>'),
        'text': original.replace('</svg>', '<text>Caption</text></svg>'),
        'background-rect': original.replace('</svg>', f'<rect width="{w}" height="{h}" fill="#FFFFFF"/></svg>'),
        'background-circle': original.replace('</svg>', f'<circle r="{max(float(w), float(h))}" fill="#FFFFFF"/></svg>'),
        'background-ellipse': original.replace('</svg>', f'<ellipse rx="{w}" ry="{h}" fill="#FFFFFF"/></svg>'),
        'role': original.replace('role="img"', ''),
        'label': original.replace('aria-label=', 'missing-label='),
        'animation': original.replace('</svg>', '<animate/></svg>'),
        'css': original.replace('<g ', '<g style="fill:red" ', 1),
        'bow': original.replace('id="bow"', 'id="not-bow"'),
        'confetti': original.replace('id="confetti"', 'id="not-confetti"'),
        'xml': '<svg',
        'path-data': original.replace('</svg>', '<path d="M10 10Q20 3050 40"/></svg>'),
        'variant': original.replace('data-gender="female"', 'data-gender="unknown"', 1),
        'motion-parts': original.replace('data-part="arm-right"', 'data-part="missing-arm"'),
    }
    assert not validate(original.encode(), path), 'valid control'
    for name, broken in cases.items():
        assert validate(broken.encode(), path), name
    mountain = ART / 'mountain-desktop.svg'
    text = mountain.read_text(encoding='utf-8')
    for name, broken in {
        'safe-zone': text.replace('cx="180" cy="616"', 'cx="900" cy="616"'),
        'layers': text.replace('id="snow"', 'id="not-snow"'),
        'decorative': text.replace('aria-hidden="true"', ''),
    }.items():
        assert validate(broken.encode(), mountain), name
    effect = FX / 'sparkles.svg'
    broken = re.sub(r' data-fx-piece="[^"]+"', '', effect.read_text(encoding='utf-8'))
    assert validate(broken.encode(), effect), 'effect-parts'
    assert valid_path('M0 0 C1 1 2 2 3 3Z') and not valid_path('M0 0 Q1 23 4')
    badge = BADGES / 'collector.svg'
    source = badge.read_text(encoding='utf-8')
    assert not validate(source.encode(), badge), 'valid badge control'
    badge_cases = {
        'text': source.replace('</svg>', '<text>50</text></svg>'),
        'color': source.replace('#493244', '#123456'),
        'layers': source.replace('id="medal"', 'id="missing"'),
        'order': source.replace('id="ribbon"', 'id="emblem"', 1),
        'nested-layer': source.replace('</svg>', '<g/></svg>'),
        'viewBox': source.replace('0 0 120 140', '0 0 120 120'),
        'a11y': source.replace('aria-hidden="true"', ''),
        'focus': source.replace('focusable="false"', 'focusable="true"'),
        'stroke': source.replace('stroke-width="4"', 'stroke-width="2"'),
        'rounded': source.replace('stroke-linejoin="round"', ''),
        'tier': source.replace('data-tier="bronze"', 'data-tier="gold"'),
        'rank': source.replace('data-rank="1"', 'data-rank="3"'),
        'shape': source.replace('data-shape="round"', 'data-shape="sunburst-16"'),
    }
    for name, broken in badge_cases.items():
        assert validate(broken.encode(), badge), 'badge-' + name
    more_cases = 0
    for name, changes in {
        'collector-silver.svg': [('scallop', 'C', 'L')],
        'collector-gold.svg': [('leaves', 'data-laurel-leaf="true"', 'missing-leaf="true"'), ('crown', 'id="crown"', 'id="missing-crown"')],
        'streak-flame.svg': [('layer', 'id="flame-mid"', 'id="missing"'), ('color', '#F2803A', '#123456'), ('origin', 'data-origin="60 140"', 'data-origin="0 0"'), ('embers', 'id="embers"', 'id="missing"')],
    }.items():
        path = (FX if name == 'streak-flame.svg' else BADGES) / name
        text = path.read_text(encoding='utf-8')
        assert not validate(text.encode(), path), name + ' valid control'
        for label, old, new in changes:
            assert validate(text.replace(old, new).encode(), path), name + '-' + label
            more_cases += 1
    print(f'self-test OK ({len(cases) + 4 + len(badge_cases) + more_cases} broken variants detected; valid controls PASS)')


def main():
    tokens = json.loads((ROOT / 'docs/03-brand/tokens.json').read_text(encoding='utf-8'))
    token_colors = {c.upper()[1:] for c in re.findall(r'#[0-9a-fA-F]{6}', json.dumps(tokens['color']))}
    assert ALLOWED <= token_colors, 'illustration palette must exist in tokens'
    badge_ids = {item['id'] for item in BADGE_MANIFEST['badges']}
    tiers = {'bronze': 1, 'silver': 2, 'gold': 3}
    assert len(badge_ids) == len(BADGE_MANIFEST['badges']) == 30
    assert len(BADGE_MANIFEST['assets']) == 90
    assert {(item['badgeId'], item['tier']) for item in BADGE_MANIFEST['assets']} == {(name, tier) for name in badge_ids for tier in tiers}
    expected_files = {item['file'] for item in BADGE_MANIFEST['assets']} | set(BADGE_MANIFEST['aliases'])
    assert {p.name for p in BADGES.glob('*.svg')} == expected_files
    for item in BADGE_MANIFEST['assets']:
        assert item['file'] == item['badgeId'] + '-' + item['tier'] + '.svg'
        assert item['viewBox'] == '0 0 120 140' and item['rank'] == tiers[item['tier']]
    assert len(BADGE_MANIFEST['aliases']) == 6
    for alias, target in BADGE_MANIFEST['aliases'].items():
        assert (BADGES / alias).read_bytes() == (BADGES / target).read_bytes(), alias
    pairs = {(item['character'], item['gender']) for item in CHARACTERS['assets'] if item['pose'] == 'welcome'}
    assert pairs == {(name, gender) for name in ('mimi', 'bobo', 'pipi', 'lulu', 'fifi', 'coco') for gender in ('female', 'male')}
    for alias, target in CHARACTERS['aliases'].items():
        assert (CHAR / alias).read_bytes() == (CHAR / target).read_bytes(), alias
    failed = False
    for path in SPECS:
        errors = validate(path.read_bytes(), path) if path.exists() else ['missing']
        failed |= bool(errors)
        print(('FAIL ' + ', '.join(errors) if errors else 'OK') + ' ' + str(path.relative_to(ROOT)))
    if failed:
        return 1
    if '--self-test' in sys.argv:
        self_test()
    print(f'PASS {len(SPECS)} SVG assets; 12 character/gender pairs; 9 mascot aliases; 30 badges x3 tiers +6 badge aliases')
    return 0


if __name__ == '__main__':
    sys.exit(main())
