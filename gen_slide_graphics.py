import os
from PIL import Image, ImageDraw, ImageFont

def generate_logo(output_path='shusthoshathi_logo.png'):
    width, height = 800, 240
    img = Image.new('RGBA', (width, height), (255, 255, 255, 0))
    draw = ImageDraw.Draw(img)

    try:
        title_font = ImageFont.truetype('arialbd.ttf', 44)
        bangla_font = ImageFont.truetype('arialbd.ttf', 32)
        sub_font = ImageFont.truetype('arial.ttf', 18)
    except:
        title_font = ImageFont.load_default()
        bangla_font = title_font
        sub_font = title_font

    # Draw rounded emblem icon on left
    cx, cy, r = 110, 120, 75
    # Outer circle with gradient feel
    draw.ellipse([(cx - r, cy - r), (cx + r, cy + r)], fill=(26, 54, 93, 255), outline=(6, 182, 212, 255), width=5)
    # Medical cross / heart combo in cyan/white
    # Horizontal bar
    draw.rounded_rectangle([(cx - 40, cy - 14), (cx + 40, cy + 14)], radius=7, fill=(6, 182, 212, 255))
    # Vertical bar
    draw.rounded_rectangle([(cx - 14, cy - 40), (cx + 14, cy + 40)], radius=7, fill=(6, 182, 212, 255))
    # Inner white dot
    draw.ellipse([(cx - 8, cy - 8), (cx + 8, cy + 8)], fill=(255, 255, 255, 255))

    # Text
    draw.text((220, 50), "ShusthoShathi AI", fill=(26, 54, 93, 255), font=title_font)
    draw.text((220, 110), "সুস্থসাথী এআই", fill=(6, 182, 212, 255), font=bangla_font)
    draw.text((220, 165), "A Smart Family Healthcare Assistance Platform", fill=(100, 116, 139, 255), font=sub_font)

    img.save(output_path, 'PNG')
    print(f"Generated logo at {output_path}")

def generate_module_card(title_en, title_bn, desc, icon_type, color_theme, filename):
    w, h = 500, 320
    img = Image.new('RGB', (w, h), (255, 255, 255))
    draw = ImageDraw.Draw(img)

    try:
        h_font = ImageFont.truetype('arialbd.ttf', 22)
        bn_font = ImageFont.truetype('arial.ttf', 17)
        b_font = ImageFont.truetype('arial.ttf', 15)
        tag_font = ImageFont.truetype('arialbd.ttf', 12)
    except:
        h_font = ImageFont.load_default()
        bn_font = h_font
        b_font = h_font
        tag_font = h_font

    # Card border and header
    border_col = color_theme
    draw.rounded_rectangle([(2, 2), (w-3, h-3)], radius=14, outline=border_col, width=3)
    draw.rounded_rectangle([(2, 2), (w-3, 65)], radius=14, fill=color_theme)
    # Square bottom of header
    draw.rectangle([(2, 45), (w-3, 65)], fill=color_theme)

    # Header text
    draw.text((20, 20), title_en, fill=(255, 255, 255), font=h_font)
    draw.text((20, 75), title_bn, fill=color_theme, font=bn_font)

    # Tag pill
    draw.rounded_rectangle([(w - 145, 18), (w - 20, 48)], radius=8, fill=(255, 255, 255))
    draw.text((w - 82, 33), "APPROVED MVP", fill=color_theme, font=tag_font, anchor="mm")

    # Body lines
    import textwrap
    lines = textwrap.wrap(desc, width=42)
    y_text = 115
    for l in lines:
        draw.text((20, y_text), l, fill=(45, 55, 72), font=b_font)
        y_text += 26

    # Bottom UI Mockup preview bar
    draw.rectangle([(15, h - 60), (w - 15, h - 15)], fill=(241, 245, 249))
    draw.rounded_rectangle([(25, h - 50), (140, h - 25)], radius=6, fill=color_theme)
    draw.text((82, h - 37), "Interactive UI", fill=(255, 255, 255), font=tag_font, anchor="mm")
    draw.text((155, h - 37), "Bilingual • Responsive • Offline Cached", fill=(100, 116, 139), font=tag_font, anchor="lm")

    img.save(filename, 'PNG')
    print(f"Generated module card {filename}")

if __name__ == '__main__':
    generate_logo()
    generate_module_card("1. AI Health Assistant", "এআই স্বাস্থ্য তথ্য সহকারী", 
                         "Bilingual conversational guidance with strict zero-diagnosis safety filters and automatic emergency triage redirection.", 
                         "ai", (26, 54, 93), "mod_ai_assistant.png")
    generate_module_card("2. Medicine Reminders", "ওষুধ ব্যবস্থাপনা ও রিমাইন্ডার", 
                         "User-entered dosage schedules based on existing prescriptions; dual browser alert and SMS fallback logging.", 
                         "med", (6, 182, 212), "mod_medicine.png")
    generate_module_card("3. Doctor Appointment Hub", "ডাক্তার অ্যাপয়েন্টমেন্ট হাব", 
                         "Doctor chamber directory, specialty filtering, and mock booking request status management.", 
                         "doc", (37, 99, 235), "mod_doctor.png")
    generate_module_card("4. Family Health Dashboard", "পারিবারিক স্বাস্থ্য ড্যাশবোর্ড", 
                         "Caregiver profile switching (self, parents, children) with aggregated daily adherence progress tracking.", 
                         "fam", (14, 165, 233), "mod_family.png")
    generate_module_card("5. Emergency Contacts Hub", "জরুরি যোগাযোগ ও হটলাইন", 
                         "Instant one-tap access to National 999, Shastho Batayon 16263, and offline-cached personal family caregiver contacts.", 
                         "emg", (220, 38, 38), "mod_emergency.png")

