import os
from PIL import Image, ImageDraw, ImageFont

def generate_network_diagram(output_path='aon_network_diagram.png'):
    width = 1900
    height = 1000
    img = Image.new('RGB', (width, height), color=(255, 255, 255))
    draw = ImageDraw.Draw(img)

    try:
        title_font = ImageFont.truetype('arial.ttf', 24)
        node_title_font = ImageFont.truetype('arialbd.ttf', 16)
        node_text_font = ImageFont.truetype('arial.ttf', 13)
        small_font = ImageFont.truetype('ariali.ttf', 12)
        legend_font = ImageFont.truetype('arial.ttf', 14)
    except:
        title_font = ImageFont.load_default()
        node_title_font = title_font
        node_text_font = title_font
        small_font = title_font
        legend_font = title_font

    # Title Banner
    draw.rectangle([(40, 20), (width - 40, 75)], fill=(26, 54, 93))
    draw.text((width // 2, 47), "Activity-on-Node (AON) Network Diagram — ShusthoShathi AI Implementation", 
              fill=(255, 255, 255), font=title_font, anchor="mm")

    # Layout Columns
    col_x = [120, 310, 540, 770, 1030, 1290, 1530, 1760]
    
    nodes = {
        'Start': {'pos': (col_x[0], 500), 'type': 'term', 'label': 'START\nDay 0'},
        'A': {'pos': (col_x[1], 500), 'name': 'A: Reqs & Planning Spec', 'te': 5, 'es': 0, 'ef': 5, 'ls': 0, 'lf': 5, 'crit': True},
        'B': {'pos': (col_x[2], 260), 'name': 'B: Arch & DB Design', 'te': 6, 'es': 5, 'ef': 11, 'ls': 5, 'lf': 11, 'crit': True},
        'C': {'pos': (col_x[2], 500), 'name': 'C: AI Safety Boundaries', 'te': 4, 'es': 5, 'ef': 9, 'ls': 13, 'lf': 17, 'crit': False},
        'D': {'pos': (col_x[2], 740), 'name': 'D: Bilingual UI/UX Shell', 'te': 5, 'es': 5, 'ef': 10, 'ls': 6, 'lf': 11, 'crit': False, 'near_crit': True},
        'E': {'pos': (col_x[3], 500), 'name': 'E: Auth & Family Hub', 'te': 6, 'es': 11, 'ef': 17, 'ls': 11, 'lf': 17, 'crit': True},
        'F': {'pos': (col_x[4], 180), 'name': 'F: Medicine Reminders', 'te': 8, 'es': 17, 'ef': 25, 'ls': 18, 'lf': 26, 'crit': False, 'near_crit': True},
        'G': {'pos': (col_x[4], 390), 'name': 'G: AI Health Assistant', 'te': 9, 'es': 17, 'ef': 26, 'ls': 17, 'lf': 26, 'crit': True},
        'H': {'pos': (col_x[4], 600), 'name': 'H: Doctor Appointments', 'te': 6, 'es': 17, 'ef': 23, 'ls': 20, 'lf': 26, 'crit': False},
        'I': {'pos': (col_x[4], 810), 'name': 'I: Emergency Contacts', 'te': 3, 'es': 17, 'ef': 20, 'ls': 23, 'lf': 26, 'crit': False},
        'J': {'pos': (col_x[5], 500), 'name': 'J: System Integration', 'te': 7, 'es': 26, 'ef': 33, 'ls': 26, 'lf': 33, 'crit': True},
        'K': {'pos': (col_x[6], 350), 'name': 'K: Safety & Privacy Audit', 'te': 4, 'es': 33, 'ef': 37, 'ls': 35, 'lf': 39, 'crit': False},
        'L': {'pos': (col_x[6], 650), 'name': 'L: Usability & Testing', 'te': 6, 'es': 33, 'ef': 39, 'ls': 33, 'lf': 39, 'crit': True},
        'M': {'pos': (col_x[7]-80, 500), 'name': 'M: Deployment & Review', 'te': 3, 'es': 39, 'ef': 42, 'ls': 39, 'lf': 42, 'crit': True},
        'Finish': {'pos': (col_x[7]+50, 500), 'type': 'term', 'label': 'FINISH\nDay 42'}
    }

    edges = [
        ('Start', 'A', True),
        ('A', 'B', True),
        ('A', 'C', False),
        ('A', 'D', False),
        ('B', 'E', True),
        ('D', 'E', False),
        ('E', 'F', False),
        ('C', 'G', False),
        ('E', 'G', True),
        ('E', 'H', False),
        ('E', 'I', False),
        ('F', 'J', False),
        ('G', 'J', True),
        ('H', 'J', False),
        ('I', 'J', False),
        ('J', 'K', False),
        ('J', 'L', True),
        ('K', 'M', False),
        ('L', 'M', True),
        ('M', 'Finish', True)
    ]

    node_w = 176
    node_h = 78

    def draw_arrow(start_pt, end_pt, is_crit):
        color = (197, 48, 48) if is_crit else (113, 128, 150)
        line_w = 3 if is_crit else 2
        draw.line([start_pt, end_pt], fill=color, width=line_w)
        import math
        angle = math.atan2(end_pt[1] - start_pt[1], end_pt[0] - start_pt[0])
        arrow_len = 11
        p1 = (end_pt[0] - arrow_len * math.cos(angle - math.pi/6),
              end_pt[1] - arrow_len * math.sin(angle - math.pi/6))
        p2 = (end_pt[0] - arrow_len * math.cos(angle + math.pi/6),
              end_pt[1] - arrow_len * math.sin(angle + math.pi/6))
        draw.polygon([end_pt, p1, p2], fill=color)

    for u, v, crit in edges:
        u_info = nodes[u]
        v_info = nodes[v]
        ux, uy = u_info['pos']
        vx, vy = v_info['pos']
        
        uw = 80 if u_info.get('type') == 'term' else node_w
        vw = 80 if v_info.get('type') == 'term' else node_w
        
        start_pt = (ux + uw//2, uy)
        end_pt = (vx - vw//2, vy)
        draw_arrow(start_pt, end_pt, crit)

    for k, info in nodes.items():
        x, y = info['pos']
        if info.get('type') == 'term':
            rx, ry = 42, 32
            draw.ellipse([(x - rx, y - ry), (x + rx, y + ry)], fill=(43, 108, 176), outline=(26, 54, 93), width=2)
            lines = info['label'].split('\n')
            draw.text((x, y - 8), lines[0], fill=(255, 255, 255), font=node_title_font, anchor="mm")
            draw.text((x, y + 10), lines[1], fill=(237, 242, 247), font=small_font, anchor="mm")
        else:
            w = node_w
            h = node_h
            crit = info['crit']
            near_crit = info.get('near_crit', False)
            
            if crit:
                fill_color = (255, 235, 235)
                border_color = (197, 48, 48)
                header_fill = (229, 62, 62)
            elif near_crit:
                fill_color = (255, 250, 235)
                border_color = (214, 158, 46)
                header_fill = (221, 107, 32)
            else:
                fill_color = (235, 248, 255)
                border_color = (49, 130, 206)
                header_fill = (43, 108, 176)
                
            x1, y1 = x - w//2, y - h//2
            x2, y2 = x + w//2, y + h//2
            
            draw.rectangle([(x1, y1), (x2, y2)], fill=fill_color, outline=border_color, width=2)
            draw.rectangle([(x1, y1), (x2, y1 + 25)], fill=header_fill)
            draw.text((x, y1 + 13), info['name'].split(':')[0] + f" (te = {info['te']}d)", fill=(255, 255, 255), font=node_title_font, anchor="mm")
            
            desc = info['name'].split(':')[1].strip()
            draw.text((x, y1 + 38), desc, fill=(45, 55, 72), font=node_text_font, anchor="mm")
            
            draw.line([(x1, y1 + 50), (x2, y1 + 50)], fill=border_color, width=1)
            grid_text = f"ES:{info['es']}  EF:{info['ef']}  |  LS:{info['ls']}  LF:{info['lf']}"
            draw.text((x, y1 + 63), grid_text, fill=(74, 85, 104), font=small_font, anchor="mm")

    # Legend at bottom
    leg_y = height - 60
    draw.rectangle([(40, leg_y - 18), (width - 40, height - 12)], fill=(247, 250, 252), outline=(203, 213, 224), width=1)
    
    # Critical legend
    draw.line([(55, leg_y + 10), (105, leg_y + 10)], fill=(197, 48, 48), width=3)
    draw.rectangle([(115, leg_y), (135, leg_y + 20)], fill=(255, 235, 235), outline=(197, 48, 48), width=2)
    draw.text((145, leg_y + 10), "Critical Path (Float = 0)", fill=(45, 55, 72), font=legend_font, anchor="lm")
    
    # Near Critical legend
    draw.rectangle([(360, leg_y), (380, leg_y + 20)], fill=(255, 250, 235), outline=(214, 158, 46), width=2)
    draw.text((390, leg_y + 10), "Near-Critical: D & F (TF = 1 Day)", fill=(45, 55, 72), font=legend_font, anchor="lm")

    # Non-critical legend
    draw.line([(675, leg_y + 10), (725, leg_y + 10)], fill=(113, 128, 150), width=2)
    draw.rectangle([(735, leg_y), (755, leg_y + 20)], fill=(235, 248, 255), outline=(49, 130, 206), width=2)
    draw.text((765, leg_y + 10), "Non-Critical (Positive Float)", fill=(45, 55, 72), font=legend_font, anchor="lm")
    
    # Metrics box
    metrics_str = "Critical Path: A → B → E → G → J → L → M  |  PERT: 42 Work Days  |  Baseline Target: 60 Work Days (18d Reserve)"
    draw.text((width - 55, leg_y + 10), metrics_str, fill=(26, 54, 93), font=node_title_font, anchor="rm")

    img.save(output_path, 'PNG', dpi=(300, 300))
    print(f"Generated updated network diagram at {output_path}")

if __name__ == '__main__':
    generate_network_diagram()
