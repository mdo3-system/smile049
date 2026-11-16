# -*- coding: utf-8 -*-
# 敷地ポリゴン・母屋・ガレージのSVG整合性テスト

ITO_COORDS = [
  { "no": 1, "x": 7.891, "y": 19.700, "isRoad": False },
  { "no": 2, "x": -7.035, "y": 19.699, "isRoad": False },
  { "no": 3, "x": -9.018, "y": 19.650, "isRoad": False },
  { "no": 4, "x": -10.610, "y": 2.642, "isRoad": False },
  { "no": 5, "x": -14.690, "y": 1.946, "isRoad": False },
  { "no": 6, "x": -26.299, "y": 3.306, "isRoad": True },
  { "no": 7, "x": -27.461, "y": -3.397, "isRoad": True },
  { "no": 8, "x": -24.689, "y": 0.588, "isRoad": False },
  { "no": 9, "x": -10.940, "y": -1.043, "isRoad": False },
  { "no": 10, "x": -9.052, "y": -0.539, "isRoad": False },
  { "no": 11, "x": -6.340, "y": 1.323, "isRoad": False },
  { "no": 12, "x": -2.422, "y": 3.793, "isRoad": False },
  { "no": 13, "x": 1.071, "y": 5.842, "isRoad": False },
  { "no": 14, "x": 3.870, "y": 7.349, "isRoad": False },
  { "no": 15, "x": 6.388, "y": 8.621, "isRoad": False },
  { "no": 16, "x": 7.031, "y": 9.387, "isRoad": False },
  { "no": 17, "x": 7.842, "y": 12.062, "isRoad": False },
  { "no": 18, "x": 8.329, "y": 14.153, "isRoad": False },
  { "no": 19, "x": 8.243, "y": 16.514, "isRoad": False },
  { "no": 20, "x": 8.167, "y": 18.271, "isRoad": False }
]

def is_point_in_polygon(x, y, poly):
    n = len(poly)
    inside = False
    p1 = poly[0]
    for i in range(1, n + 1):
        p2 = poly[i % n]
        if y > min(p1['y'], p2['y']):
            if y <= max(p1['y'], p2['y']):
                if x <= max(p1['x'], p2['x']):
                    if p1['y'] != p2['y']:
                        xinters = (y - p1['y']) * (p2['x'] - p1['x']) / (p2['y'] - p1['y']) + p1['x']
                    if p1['x'] == p2['x'] or x <= xinters:
                        inside = not inside
        p1 = p2
    return inside

# 母屋寸法
houseW = 9.7
houseD = 10.745

# 境界離れ寸法（初期値）
north_clearance = 1.0 # 1000mm
east_clearance = 3.8  # 3800mm
existing_clearance = 0.6 # 600mm

xs = [p['x'] for p in ITO_COORDS]
ys = [p['y'] for p in ITO_COORDS]
maxX = max(xs) # 8.329
maxY = max(ys) # 19.700

# 母屋座標
house_north = maxY - north_clearance # 18.700
house_south = house_north - houseD   # 7.955
house_east = maxX - east_clearance   # 4.529
house_west = house_east - houseW     # -5.171

# ガレージ座標 (3.3m x 5.3m)
garage_w = 3.3
garage_d = 5.3
garage_east = house_west - existing_clearance # -5.771
garage_west = garage_east - garage_w         # -9.071
garage_north = house_north - 1.0             # 17.700
garage_south = garage_north - garage_d       # 12.400

# 内外検証
h_corners = [
    ("H-NW", house_west, house_north),
    ("H-NE", house_east, house_north),
    ("H-SE", house_east, house_south),
    ("H-SW", house_west, house_south)
]
g_corners = [
    ("G-NW", garage_west, garage_north),
    ("G-NE", garage_east, garage_north),
    ("G-SE", garage_east, garage_south),
    ("G-SW", garage_west, garage_south)
]

print("=== 母屋配置検証 ===")
h_all = True
for name, cx, cy in h_corners:
    inside = is_point_in_polygon(cx, cy, ITO_COORDS)
    print(f"{name}: ({cx:.3f}, {cy:.3f}) -> {'INSIDE (OK)' if inside else 'OUTSIDE (NG)'}")
    if not inside: h_all = False

print("\n=== ガレージ配置検証 ===")
g_all = True
for name, cx, cy in g_corners:
    inside = is_point_in_polygon(cx, cy, ITO_COORDS)
    print(f"{name}: ({cx:.3f}, {cy:.3f}) -> {'INSIDE (OK)' if inside else 'OUTSIDE (NG)'}")
    if not inside: g_all = False

if h_all and g_all:
    print("\nALL PASSED: Both House and Garage are 100% inside the site polygon!")
else:
    print("\nFAILED: Geometry needs adjustment.")
