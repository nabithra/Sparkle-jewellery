from PIL import Image, ImageDraw, ImageFilter

src = Image.open(r"c:\Users\admin\sparkle1\public\images\logo-150.jpg").convert("RGBA")
w, h = src.size
px = src.load()

# Find the circular mark by locating non-black pixels.
xs, ys = [], []
for y in range(h):
    for x in range(w):
        r, g, b, _ = px[x, y]
        if r + g + b > 80:
            xs.append(x)
            ys.append(y)

minx, maxx = min(xs), max(xs)
miny, maxy = min(ys), max(ys)
cx = (minx + maxx) / 2
cy = (miny + maxy) / 2
radius = max(maxx - minx, maxy - miny) / 2 - 0.5

mask = Image.new("L", (w, h), 0)
draw = ImageDraw.Draw(mask)
draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(0.4))

out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
out.paste(src, (0, 0))
out.putalpha(mask)

bbox = out.getbbox()
out = out.crop(bbox)
out = out.resize((out.width * 6, out.height * 6), Image.Resampling.LANCZOS)
out.save(r"c:\Users\admin\sparkle1\public\images\logo.png")
print(out.size)
