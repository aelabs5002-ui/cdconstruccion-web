import os
import shutil
from PIL import Image
from pathlib import Path

# 1. Backup
print("Creating backup...")
backup_dir = Path('../CDconstruccion_backup')
if not backup_dir.exists():
    shutil.copytree('.', backup_dir, ignore=shutil.ignore_patterns('node_modules', '.git', 'optimize.py', '__pycache__'))
print("Backup created at", backup_dir)

# 2. Conversion
images_dir = Path('assets/images')
masters = list(images_dir.glob('*-master.jpg'))
masters.append(images_dir / 'hero-home.jpg')
masters.append(images_dir / 'fabricacion-metalmecanica.jpg')

print("Converting to webp...")
for path in masters:
    if not path.exists():
        continue
    img = Image.open(path)
    new_path = path.with_suffix('.webp')
    # Save as WebP with balanced quality
    img.save(new_path, 'WEBP', quality=80, method=6)
    print(f"Saved {new_path}")

# 3. Thumbnails
thumb_mapping = {
    'atencion-master.jpg': 'emergencias-thumb.webp',
    'fabricacion-master.jpg': 'fabricacion-thumb.webp',
    'mantenimiento-master.jpg': 'mantenimiento-thumb.webp',
    'proyectos-master.jpg': 'proyectos-thumb.webp',
    'nosotros-master.jpg': 'nosotros-thumb.webp',
    'contacto-master.jpg': 'contacto-thumb.webp'
}

print("Creating thumbnails...")
for orig, target in thumb_mapping.items():
    path = images_dir / orig
    if path.exists():
        img = Image.open(path)
        # Resize to max 600px width for quick cards
        img.thumbnail((600, 600))
        thumb_path = images_dir / target
        img.save(thumb_path, 'WEBP', quality=75, method=6)
        print(f"Saved {thumb_path}")
