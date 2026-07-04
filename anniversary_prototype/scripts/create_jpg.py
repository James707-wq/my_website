from PIL import Image, ImageDraw, ImageFont
import os

os.makedirs('assets/images', exist_ok=True)

images_config = [
    ('our_first_selfie.jpg', (255, 235, 245), '💕\nOur First Selfie', (150, 150, 180, 180)),
    ('first_date.jpg', (255, 240, 247), '💑\nFirst Date', (150, 150, 180, 180)),
    ('random_laughs.jpg', (255, 242, 250), '😄\nRandom Laughs', (150, 150, 180, 180)),
    ('beach_trip.jpg', (255, 244, 239), '🏖️\nBeach Trip', (150, 150, 180, 180)),
    ('coffee_dates.jpg', (255, 242, 248), '☕\nCoffee Dates', (150, 150, 180, 180)),
    ('sunset_together.jpg', (255, 240, 247), '🌅\nSunset Together', (150, 150, 180, 180)),
    ('anniversary_picture.jpg', (255, 241, 247), '✨\nAnniversary Picture', (150, 150, 180, 180)),
]

for filename, bg_color, text, accent_box in images_config:
    img = Image.new('RGB', (800, 600), bg_color)
    draw = ImageDraw.Draw(img)
    
    x1, y1, x2, y2 = accent_box
    draw.rectangle([x1-50, y1-50, x2+50, y2+50], fill=(255, 200, 220), outline=(200, 100, 150), width=3)
    
    draw.text((400, 350), text, fill=(120, 60, 90), anchor='mm', align='center')
    
    img.save(f'assets/images/{filename}', 'JPEG', quality=85)
    print(f'Created {filename}')
