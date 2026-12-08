from PIL import Image, ImageSequence
from pathlib import Path
for p in Path('public/motion-v9').glob('*/animation.webp'):
    for i, frame in enumerate(ImageSequence.Iterator(Image.open(p))):
        frame.convert('RGBA').save(p.parent / f'{i}.png')
