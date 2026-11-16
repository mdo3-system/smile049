// デフォルトの敷地・母屋配置データ（標準変形地ポリゴン・母屋・配置寸法）
export const DEFAULT_SITE_DATA = {
  siteParams: {
    roadWidth: 6.8,
    backWidth: 7.5,
    depthLeft: 10.5,
    depthRight: 11.2,
    skewAngle: 0,
    hasExistingBuilding: true,
    existingBuildingPos: 'right',
    mainHouseWidth: 8.5,
    mainHouseDepth: 9.5,
    houseEaveOffset: 500,
    houseNorthClearance: 1500,
    houseWestExtend: 5969.8,
    houseDrawStyle: 'hatch',
    houseSiteX: -3.048,
    houseSiteY: 8.7,
    garageSiteX: -6.948,
    garageSiteY: 12.4,
    existingBuildingDist: 2,
    existingBuildingOffset: 0.6,
    polygonCoords: [
      { no: 1, x: 7.891, y: 19.7, isRoad: false },
      { no: 2, x: -7.035, y: 19.699, isRoad: false },
      { no: 3, x: -9.018, y: 19.65, isRoad: false },
      { no: 4, x: -10.61, y: 2.642, isRoad: false },
      { no: 5, x: -14.69, y: 1.946, isRoad: false },
      { no: 6, x: -26.299, y: 3.306, isRoad: true },
      { no: 7, x: -27.461, y: -3.397, isRoad: true },
      { no: 8, x: -24.689, y: 0.588, isRoad: false },
      { no: 9, x: -10.94, y: -1.043, isRoad: false },
      { no: 10, x: -9.052, y: -0.539, isRoad: false },
      { no: 11, x: -6.34, y: 1.323, isRoad: false },
      { no: 12, x: -2.422, y: 3.793, isRoad: false },
      { no: 13, x: 1.071, y: 5.842, isRoad: false },
      { no: 14, x: 3.87, y: 7.349, isRoad: false },
      { no: 15, x: 6.388, y: 8.621, isRoad: false },
      { no: 16, x: 7.031, y: 9.387, isRoad: false },
      { no: 17, x: 7.842, y: 12.062, isRoad: false },
      { no: 18, x: 8.329, y: 14.153, isRoad: false },
      { no: 19, x: 8.243, y: 16.514, isRoad: false },
      { no: 20, x: 8.167, y: 18.271, isRoad: false }
    ],
    siteArea: 401.95,
    effectiveArea: 353.47,
    placementReference: 'building'
  },
  clearanceSettings: {
    roadClearance: 20,
    existingClearance: 60,
    boundaryMode: 'limit30',
    adjacentClearance: 40
  },
  fittedGarage: {
    widthFront: 3.3,
    widthBack: 3.3,
    depthLeft: 5.3,
    depthRight: 5.3,
    shapeType: 'regular',
    skewOffset: 0
  }
};
