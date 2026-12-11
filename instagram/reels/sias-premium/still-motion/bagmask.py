import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
from scipy.spatial import ConvexHull
def bag_mask(im, box):
    """Soft 0..1 mask of the bag only: convex hull of the white paper (front + gusset),
    shrunk inside the black outline, fading out over the bottom of the bag where fruit sits."""
    bx0, by0, bx1, by1 = box
    arr = np.asarray(im.convert('RGB')).astype(np.float32); lum = arr.mean(2); sat = arr.max(2) - arr.min(2)
    inbox = np.zeros(lum.shape, bool); inbox[by0:by1, bx0:bx1] = True
    paper = ndi.binary_opening((lum > 170) & (sat < 9) & inbox, iterations=2)
    lab, n = ndi.label(paper); sz = ndi.sum(paper, lab, range(1, n + 1))
    keep = [i + 1 for i in np.argsort(sz)[::-1][:2] if sz[i] > 0.05 * sz.max()]
    paper = np.isin(lab, keep)
    ys, xs = np.nonzero(paper); pts = np.stack([xs, ys], 1)[::5]
    hull = pts[ConvexHull(pts).vertices]
    hm = Image.new('L', im.size, 0); ImageDraw.Draw(hm).polygon([tuple(map(float, p)) for p in hull], fill=255)
    inner = ndi.binary_erosion(np.asarray(hm) > 0, iterations=6)
    top, bot = ys.min(), ys.max(); h = bot - top
    yy = np.arange(lum.shape[0])[:, None].astype(np.float32)
    fade = np.clip(((bot - 0.13 * h) - yy) / (0.10 * h), 0, 1)
    m = inner.astype(np.float32) * fade
    return ndi.gaussian_filter(m, 2)
