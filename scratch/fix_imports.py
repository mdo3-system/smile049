# -*- coding: utf-8 -*-
with open('src/simulator/svg/svgDrawingEngine.js', 'r', encoding='utf-8') as f:
    c = f.read()

c = c.replace("from '../constants'", "from '../constants.js'")
c = c.replace("from '../geometry/buildingGeometry'", "from '../geometry/buildingGeometry.js'")

with open('src/simulator/svg/svgDrawingEngine.js', 'w', encoding='utf-8') as f:
    f.write(c)

print('Fixed imports in svgDrawingEngine.js successfully!')
