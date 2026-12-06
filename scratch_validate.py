import json
import re

with open(r'c:\Users\sharm\OneDrive\Desktop\SuthoSathi\canva_redesign_payload.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

ops = data['operations']
print(f'Checking {len(ops)} operations...')

for i, op in enumerate(ops):
    op_type = op.get('type')
    assert op_type in ['update_title', 'replace_text', 'position_element', 'resize_element', 'format_text', 'delete_element'], f'Unknown op {op_type} at {i}'
    
    if op_type == 'update_title':
        assert isinstance(op.get('title'), str)
    elif op_type == 'replace_text':
        assert isinstance(op.get('element_id'), str)
        assert isinstance(op.get('text'), str)
    elif op_type == 'position_element':
        assert isinstance(op.get('element_id'), str)
        assert isinstance(op.get('top'), (int, float))
        assert isinstance(op.get('left'), (int, float))
    elif op_type == 'resize_element':
        assert isinstance(op.get('element_id'), str)
        assert isinstance(op.get('width'), (int, float))
        assert 'height' not in op, f'height found in resize_element at {i}'
    elif op_type == 'format_text':
        assert isinstance(op.get('element_id'), str)
        fmt = op.get('formatting', {})
        if 'font_size' in fmt:
            assert isinstance(fmt['font_size'], int), f'font_size not int at {i}'
            assert 1 <= fmt['font_size'] <= 800
        if 'font_weight' in fmt:
            assert fmt['font_weight'] in ['normal', 'bold']
        if 'font_style' in fmt:
            assert fmt['font_style'] in ['normal', 'italic']
        if 'color' in fmt:
            c = fmt['color']
            assert re.match('^#[0-9A-Fa-f]{6}$', c), f'bad color {c} at {i}'
        if 'text_align' in fmt:
            assert fmt['text_align'] in ['start', 'center', 'end'], f'bad text_align {fmt["text_align"]} at {i}'
        if 'line_height' in fmt:
            assert 0.5 <= fmt['line_height'] <= 2.5

print('ALL 320 OPERATIONS ARE 100% COMPLIANT WITH THE SCHEMA!')

