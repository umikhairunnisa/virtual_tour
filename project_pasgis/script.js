(function(){
    var script = {
 "scrollBarMargin": 2,
 "downloadEnabled": false,
 "children": [
  "this.MainViewer"
 ],
 "id": "rootPlayer",
 "scrollBarWidth": 10,
 "paddingLeft": 0,
 "desktopMipmappingEnabled": false,
 "paddingRight": 0,
 "start": "this.init()",
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "scrollBarVisible": "rollOver",
 "minHeight": 20,
 "width": "100%",
 "backgroundPreloadEnabled": true,
 "definitions": [{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_4538185D_7B2D_0D15_41C9_01BAED5EA9F6",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -144.64,
  "class": "PanoramaCameraPosition",
  "pitch": -21.81
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69927D51_796B_076A_41DC_060732A4E497_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_455A4823_7B2D_0D2E_41D0_00918FEB9E67",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -5.97,
  "class": "PanoramaCameraPosition",
  "pitch": -8.95
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112012_0157_D",
 "id": "panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_699273BE_796B_0316_41D6_4AD338EFA869"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_699251B6_796B_1F16_41D5_33A52B42ADCF"
  }
 ],
 "overlays": [
  "this.overlay_66632D38_7AED_071B_41C3_F008E1579DDE",
  "this.overlay_652CD280_7AF5_1DEA_41D7_84B5A24AC71C"
 ]
},
{
 "gyroscopeVerticalDraggingEnabled": true,
 "displayPlaybackBar": true,
 "mouseControlMode": "drag_acceleration",
 "class": "PanoramaPlayer",
 "touchControlMode": "drag_rotation",
 "viewerArea": "this.MainViewer",
 "id": "MainViewerPanoramaPlayer"
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021111423_0145_D",
 "id": "panorama_6995C597_796D_0715_41CB_D6821CFB58F8",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A49F69_796D_033D_41D6_C4062D1DA39E"
  }
 ],
 "overlays": [
  "this.overlay_6FD1197D_7957_0F15_41DC_7249B88D64FD",
  "this.overlay_5F7294D5_7AD5_056A_41B4_925E3A21CA8A"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_456377B4_7B2D_032B_41B7_04A23F41016C",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -86.46,
  "class": "PanoramaCameraPosition",
  "pitch": -5.01
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49325AD5_7B2D_0D6A_41D6_B4C1461584B6",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -13.68,
  "class": "PanoramaCameraPosition",
  "pitch": -11.48
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_45C3E8A2_7B2D_0D2E_41BE_160E95F2E318",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -94.87,
  "class": "PanoramaCameraPosition",
  "pitch": -11.85
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49DB0B4D_7B2D_037A_41DD_3C48BB75F6EE",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -64.84,
  "class": "PanoramaCameraPosition",
  "pitch": -6.02
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_42559906_7B2D_0CF7_41D8_1C158087C8A6",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 169.9,
  "class": "PanoramaCameraPosition",
  "pitch": -16.21
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_45B248C3_7B2D_0D6D_413E_AC555C20E0EE",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -100.42,
  "class": "PanoramaCameraPosition",
  "pitch": -6.38
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69AE15BE_796B_0717_41D9_A76F6123097D_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "thumbnailUrl": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_t.jpg",
 "partial": false,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "hfov": 360,
 "id": "panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C",
 "label": "CAM_20261021113350_0182_D",
 "hfovMin": "135%",
 "class": "Panorama",
 "pitch": 0,
 "vfov": 180,
 "hfovMax": 130
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_467F9BC4_7B2D_036A_41C4_5CAD0C2581F6",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -80.4,
  "class": "PanoramaCameraPosition",
  "pitch": -17.91
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69925EC7_796B_0575_41B9_E0B3156F9749_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021111447_0146_D",
 "id": "panorama_69A49F69_796D_033D_41D6_C4062D1DA39E",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6995E87E_796D_0D17_41D7_53EC38658A8C"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6995C597_796D_0715_41CB_D6821CFB58F8"
  }
 ],
 "overlays": [
  "this.overlay_6ECED422_795B_052F_41DD_F25A46D8495C",
  "this.overlay_5EF8C529_7AEB_073D_41D5_82ABB6980AEA"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_490F5AE1_7B2D_0D2A_41CE_5C6C77B02037",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -93.03,
  "class": "PanoramaCameraPosition",
  "pitch": -10.19
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_44DB36AB_7B2D_053E_41D3_A5E009F2CDA9",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -79.9,
  "class": "PanoramaCameraPosition",
  "pitch": -7.99
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69AB9397_796D_0315_41B7_9C065D488C8E_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_44BB7706_7B2D_04F6_41D4_35F2CB3E433D",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 76.73,
  "class": "PanoramaCameraPosition",
  "pitch": -16.07
 }
},
{
 "items": [
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
   "media": "this.panorama_6995B291_796D_7DEA_41DB_00564A2B7E22",
   "camera": "this.panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
   "media": "this.panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089",
   "camera": "this.panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
   "media": "this.panorama_6995C597_796D_0715_41CB_D6821CFB58F8",
   "camera": "this.panorama_6995C597_796D_0715_41CB_D6821CFB58F8_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
   "media": "this.panorama_69A49F69_796D_033D_41D6_C4062D1DA39E",
   "camera": "this.panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
   "media": "this.panorama_6995E87E_796D_0D17_41D7_53EC38658A8C",
   "camera": "this.panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
   "media": "this.panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30",
   "camera": "this.panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
   "media": "this.panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0",
   "camera": "this.panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
   "media": "this.panorama_69AB9397_796D_0315_41B7_9C065D488C8E",
   "camera": "this.panorama_69AB9397_796D_0315_41B7_9C065D488C8E_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
   "media": "this.panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E",
   "camera": "this.panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
   "media": "this.panorama_6F000601_796B_04ED_41CA_744F182BD40A",
   "camera": "this.panorama_6F000601_796B_04ED_41CA_744F182BD40A_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
   "media": "this.panorama_69924ED0_796B_056A_41CF_1ECD0E715416",
   "camera": "this.panorama_69924ED0_796B_056A_41CF_1ECD0E715416_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
   "media": "this.panorama_699251B6_796B_1F16_41D5_33A52B42ADCF",
   "camera": "this.panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)",
   "media": "this.panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4",
   "camera": "this.panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)",
   "media": "this.panorama_699273BE_796B_0316_41D6_4AD338EFA869",
   "camera": "this.panorama_699273BE_796B_0316_41D6_4AD338EFA869_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 15)",
   "media": "this.panorama_69927D51_796B_076A_41DC_060732A4E497",
   "camera": "this.panorama_69927D51_796B_076A_41DC_060732A4E497_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 15, 16)",
   "media": "this.panorama_69AE15BE_796B_0717_41D9_A76F6123097D",
   "camera": "this.panorama_69AE15BE_796B_0717_41D9_A76F6123097D_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 16, 17)",
   "media": "this.panorama_69925EC7_796B_0575_41B9_E0B3156F9749",
   "camera": "this.panorama_69925EC7_796B_0575_41B9_E0B3156F9749_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 17, 18)",
   "media": "this.panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A",
   "camera": "this.panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 18, 19)",
   "media": "this.panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8",
   "camera": "this.panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 19, 20)",
   "media": "this.panorama_6992C350_796B_036B_41C4_F8868E17ECB5",
   "camera": "this.panorama_6992C350_796B_036B_41C4_F8868E17ECB5_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 20, 21)",
   "media": "this.panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB",
   "camera": "this.panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 21, 22)",
   "media": "this.panorama_6992C58E_796B_07F7_41CD_662E04B18AD0",
   "camera": "this.panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 22, 23)",
   "media": "this.panorama_69A2DF19_796B_031A_41CE_F9BF62525807",
   "camera": "this.panorama_69A2DF19_796B_031A_41CE_F9BF62525807_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 23, 24)",
   "media": "this.panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B",
   "camera": "this.panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 24, 25)",
   "media": "this.panorama_6992EB17_796B_0315_41D3_3CADB092669C",
   "camera": "this.panorama_6992EB17_796B_0315_41D3_3CADB092669C_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 25, 26)",
   "media": "this.panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD",
   "camera": "this.panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 26, 27)",
   "media": "this.panorama_69920F45_796B_036A_41C3_BF4525DFEAC3",
   "camera": "this.panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 27, 28)",
   "media": "this.panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB",
   "camera": "this.panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 28, 29)",
   "media": "this.panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035",
   "camera": "this.panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 29, 30)",
   "media": "this.panorama_69A8FB81_796B_03ED_41B5_B532204A9801",
   "camera": "this.panorama_69A8FB81_796B_03ED_41B5_B532204A9801_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 30, 31)",
   "media": "this.panorama_6993F430_796B_052A_41D4_205FE1741E76",
   "camera": "this.panorama_6993F430_796B_052A_41D4_205FE1741E76_camera"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 31, 32)",
   "media": "this.panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63",
   "camera": "this.panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_camera"
  },
  {
   "end": "this.trigger('tourEnded')",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 32, 0)",
   "media": "this.panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C",
   "camera": "this.panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_camera"
  }
 ],
 "id": "mainPlayList",
 "class": "PlayList"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_45A238B8_7B2D_0D1A_41CE_2CC4F600AD3B",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -1.19,
  "class": "PanoramaCameraPosition",
  "pitch": -8.77
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112353_0163_D",
 "id": "panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69925EC7_796B_0575_41B9_E0B3156F9749"
  }
 ],
 "overlays": [
  "this.overlay_5A1552A6_7B5F_1D36_419A_8BA2A404A03D",
  "this.overlay_4A5C863D_7B6D_0515_41CF_D2AAFBE2B55E"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_4590F8D9_7B2D_0D1A_41D0_5CFC060975D9",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 115.3,
  "class": "PanoramaCameraPosition",
  "pitch": -5.14
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_454B1801_7B2D_0CEA_41C4_56A95634A861",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 88.62,
  "class": "PanoramaCameraPosition",
  "pitch": -5.01
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021111544_0148_D",
 "id": "panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6995E87E_796D_0D17_41D7_53EC38658A8C"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0"
  }
 ],
 "overlays": [
  "this.overlay_6E7B0A59_795F_0D1A_41C5_4AA5C6328C54",
  "this.overlay_61B64C1D_7AED_051A_41DD_74CA6B201AE9"
 ]
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021113326_0181_D",
 "id": "panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6993F430_796B_052A_41D4_205FE1741E76"
  }
 ],
 "overlays": [
  "this.overlay_52C40A1D_7B77_0D15_41C8_412D435E2476"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_4225F912_7B2D_0CEF_41AB_9F814D632649",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -87.38,
  "class": "PanoramaCameraPosition",
  "pitch": -7.39
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_44CFB666_7B2D_0536_41BF_A93C85DC9BA3",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 92.25,
  "class": "PanoramaCameraPosition",
  "pitch": -8.95
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49A7CB6E_7B2D_0337_41C8_BB5B317C4C02",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 40.82,
  "class": "PanoramaCameraPosition",
  "pitch": -18.78
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6992EB17_796B_0315_41D3_3CADB092669C_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_4953BA8C_7B2D_0DFA_41D6_51005584250D",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -129.31,
  "class": "PanoramaCameraPosition",
  "pitch": -10.06
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49ECCB0D_7B2D_0CFA_41A5_9877344F10A5",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -79.48,
  "class": "PanoramaCameraPosition",
  "pitch": -14.97
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021111847_0154_D",
 "id": "panorama_69924ED0_796B_056A_41CF_1ECD0E715416",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6F000601_796B_04ED_41CA_744F182BD40A"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_699251B6_796B_1F16_41D5_33A52B42ADCF"
  }
 ],
 "overlays": [
  "this.overlay_6615332E_7AD5_0336_41DC_64A767723A0F",
  "this.overlay_62FA58AC_7AF7_0D3B_41D8_1ACC7AFD733C"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6993F430_796B_052A_41D4_205FE1741E76_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_448E3735_7B2D_0315_41D5_E9EC02E17B88",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -78.15,
  "class": "PanoramaCameraPosition",
  "pitch": -11.53
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49F43B2B_7B2D_033E_41D2_6BCEBF8300BF",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -136.79,
  "class": "PanoramaCameraPosition",
  "pitch": -6.02
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49875B97_7B2D_0315_41D4_64B5666094DE",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -76.27,
  "class": "PanoramaCameraPosition",
  "pitch": -11.07
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49CF5B39_7B2D_031D_41D1_8F6177C013A6",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -89.31,
  "class": "PanoramaCameraPosition",
  "pitch": -20.02
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021111605_0149_D",
 "id": "panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69AB9397_796D_0315_41B7_9C065D488C8E"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30"
  }
 ],
 "overlays": [
  "this.overlay_6DC4F792_795D_03EF_41DE_A726D13624D4",
  "this.overlay_612500AF_7AEF_7D35_41AA_A1B1A868F898"
 ]
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112817_0170_D",
 "id": "panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6992EB17_796B_0315_41D3_3CADB092669C"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A2DF19_796B_031A_41CE_F9BF62525807"
  }
 ],
 "overlays": [
  "this.overlay_566C58E2_7B55_0D2F_41D6_C26B978C3F62",
  "this.overlay_4F582F11_7B7B_04EA_41DE_5F4C7E5D8689"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_456EB79B_7B2D_031E_41CD_C1132001146F",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 95.74,
  "class": "PanoramaCameraPosition",
  "pitch": -7.81
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6993A6E0_796B_052A_41DC_9E99B4FF430C_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021111517_0147_D",
 "id": "panorama_6995E87E_796D_0D17_41D7_53EC38658A8C",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A49F69_796D_033D_41D6_C4062D1DA39E"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30"
  }
 ],
 "overlays": [
  "this.overlay_6EDF35CC_795D_077B_41C4_70B9014B717D",
  "this.overlay_5E5318F5_7AED_0D15_41CB_830A12DA4AD7"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_45D3B8AE_7B2D_0D36_41C0_DE42FEEA4650",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -97.67,
  "class": "PanoramaCameraPosition",
  "pitch": -11.53
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112030_0158_D",
 "id": "panorama_699273BE_796B_0316_41D6_4AD338EFA869",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69927D51_796B_076A_41DC_060732A4E497"
  }
 ],
 "overlays": [
  "this.overlay_66E5721F_7AEF_FD16_41DC_4BB7FD493C9A",
  "this.overlay_620859B6_7AFB_0F16_41C0_BCA137C10795"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_492F8A9C_7B2D_0D1A_41D2_7C37677420DC",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 3.58,
  "class": "PanoramaCameraPosition",
  "pitch": -6.57
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112227_0160_D",
 "id": "panorama_69AE15BE_796B_0717_41D9_A76F6123097D",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69925EC7_796B_0575_41B9_E0B3156F9749"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6995B291_796D_7DEA_41DB_00564A2B7E22"
  }
 ],
 "overlays": [
  "this.overlay_5D13943E_7B2B_0516_41C3_2FC7AA1621DF",
  "this.overlay_48252650_7B6B_056A_4179_268672729934"
 ]
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112429_0165_D",
 "id": "panorama_6992C350_796B_036B_41C4_F8868E17ECB5",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB"
  }
 ],
 "overlays": [
  "this.overlay_5B0B99E1_7B5B_0F2A_41D2_E93279078238",
  "this.overlay_4C006506_7B75_04F6_41D4_24E622EA3AEC"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69A2DF19_796B_031A_41CE_F9BF62525807_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_44C1E689_7B2D_05FD_41C5_39CE19085CD1",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -77.28,
  "class": "PanoramaCameraPosition",
  "pitch": -12.58
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_427778EF_7B2D_0D36_41D6_93AB7186281A",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -94.22,
  "class": "PanoramaCameraPosition",
  "pitch": -8.45
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_45ED4882_7B2D_0DEF_41BE_6D1800A3DB11",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -99.87,
  "class": "PanoramaCameraPosition",
  "pitch": -7.26
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49AEFB5D_7B2D_031A_41AA_4730D5E3F1E7",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 99.46,
  "class": "PanoramaCameraPosition",
  "pitch": -10.97
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021111357_0144_D",
 "id": "panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6995C597_796D_0715_41CB_D6821CFB58F8"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6995B291_796D_7DEA_41DB_00564A2B7E22"
  }
 ],
 "overlays": [
  "this.overlay_6EF4C77C_7957_031B_41A4_0B5624D33255",
  "this.overlay_5C62CA60_7AD7_0D2B_41B0_81C0764E7AD8"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_493F3ABF_7B2D_0D15_41DB_50B0EBB525C8",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 79.85,
  "class": "PanoramaCameraPosition",
  "pitch": -19.7
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_449BC775_7B2D_032A_41C1_F51636EAD278",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 84.72,
  "class": "PanoramaCameraPosition",
  "pitch": -4.22
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021111651_0151_D",
 "id": "panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6F000601_796B_04ED_41CA_744F182BD40A"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69AB9397_796D_0315_41B7_9C065D488C8E"
  }
 ],
 "overlays": [
  "this.overlay_6950BB4A_7FD5_037F_41DB_D11CF6AD8215",
  "this.overlay_63F5EDD3_7AEB_076E_41DA_DA240359ECE4"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6995C597_796D_0715_41CB_D6821CFB58F8_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021113308_0180_D",
 "id": "panorama_6993F430_796B_052A_41D4_205FE1741E76",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A8FB81_796B_03ED_41B5_B532204A9801"
  }
 ],
 "overlays": [
  "this.overlay_520A58D4_7B75_0D6B_41D9_1DF272D03B0C",
  "this.overlay_53300D93_7B75_07ED_41DA_47D7AAAFB179"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_4666DBB8_7B2D_031A_41D7_FC78F364DB27",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6992C350_796B_036B_41C4_F8868E17ECB5_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112834_0171_D",
 "id": "panorama_6992EB17_796B_0315_41D3_3CADB092669C",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B"
  }
 ],
 "overlays": [
  "this.overlay_5745E463_7B6B_052D_41CC_44B2B5630A86",
  "this.overlay_4E26A7C0_7B7B_036A_41BB_50F1366175B1"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_450EE86A_7B2D_0D3F_41CC_690175291AB0",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 99.41,
  "class": "PanoramaCameraPosition",
  "pitch": -7.3
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69924ED0_796B_056A_41CF_1ECD0E715416_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112501_0167_D (1)",
 "id": "panorama_6992C58E_796B_07F7_41CD_662E04B18AD0",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A2DF19_796B_031A_41CE_F9BF62525807"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB"
  }
 ],
 "overlays": [
  "this.overlay_58AF06E7_7B57_0535_4191_50F181974BC6",
  "this.overlay_48108C46_7B55_0577_41D0_9862B5D94BE2"
 ]
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112050_0159_D",
 "id": "panorama_69927D51_796B_076A_41DC_060732A4E497",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_699273BE_796B_0316_41D6_4AD338EFA869"
  }
 ],
 "overlays": [
  "this.overlay_64BFAF7E_7AF5_0317_41C6_2E2D38582324"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_44AE46CE_7B2D_0577_41D6_B0C54B4F9B46",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 116.27,
  "class": "PanoramaCameraPosition",
  "pitch": -12.58
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6F000601_796B_04ED_41CA_744F182BD40A_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49214AB3_7B2D_0D2D_41B5_2E499066D2C0",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 97.9,
  "class": "PanoramaCameraPosition",
  "pitch": -7.81
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69A8FB81_796B_03ED_41B5_B532204A9801_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_699273BE_796B_0316_41D6_4AD338EFA869_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_420BA920_7B2D_0F2A_415F_A6E0FE3A8690",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 93.95,
  "class": "PanoramaCameraPosition",
  "pitch": -9
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_4235091C_7B2D_0F1A_41D8_4FF6FDDCFCB0",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -89.68,
  "class": "PanoramaCameraPosition",
  "pitch": -7.81
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_44805754_7B2D_036A_41C2_60CAB610D363",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -172.24,
  "class": "PanoramaCameraPosition",
  "pitch": -9.87
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_44A796F0_7B2D_052B_41A6_9A03EF9DFE38",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -87.38,
  "class": "PanoramaCameraPosition",
  "pitch": -9
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021111825_0153_D",
 "id": "panorama_6F000601_796B_04ED_41CA_744F182BD40A",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69924ED0_796B_056A_41CF_1ECD0E715416"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E"
  }
 ],
 "overlays": [
  "this.overlay_69FCF636_7AD7_0516_41B7_EDAEACB03E30",
  "this.overlay_639D8667_7AF5_0535_41DE_ECD314C51376"
 ]
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021113239_0179_D",
 "id": "panorama_69A8FB81_796B_03ED_41B5_B532204A9801",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6993F430_796B_052A_41D4_205FE1741E76"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035"
  }
 ],
 "overlays": [
  "this.overlay_525268C7_7B75_0D75_41BA_E3C84845B76E",
  "this.overlay_50426501_7B7B_04EA_41C9_C0182B80A2AA"
 ]
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021113225_0178_D",
 "id": "panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A8FB81_796B_03ED_41B5_B532204A9801"
  }
 ],
 "overlays": [
  "this.overlay_55E44135_7B6B_3F15_41D7_CAC54AABCF1A",
  "this.overlay_500919FF_7B7B_0F16_41B4_DF67D549B83E"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49E34B1A_7B2D_031E_41C4_1D06AA4EC7F6",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 107.27,
  "class": "PanoramaCameraPosition",
  "pitch": -7.9
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_4580C8CD_7B2D_0D75_41D0_EE9FBFE4C630",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 107.49,
  "class": "PanoramaCameraPosition",
  "pitch": -9
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112520_0168_D (1)",
 "id": "panorama_69A2DF19_796B_031A_41CE_F9BF62525807",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6992C58E_796B_07F7_41CD_662E04B18AD0"
  }
 ],
 "overlays": [
  "this.overlay_59C11E16_7B57_0517_41B6_D934D854BFFF",
  "this.overlay_4F036D00_7B75_04EB_41D9_C24BD27887C7"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_499A4BA2_7B2D_032F_41DA_254197338C0B",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -90.05,
  "class": "PanoramaCameraPosition",
  "pitch": -7.85
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_457627D4_7B2D_036A_41C4_00031863F905",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -88.44,
  "class": "PanoramaCameraPosition",
  "pitch": -7.85
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021113155_0176_D",
 "id": "panorama_69920F45_796B_036A_41C3_BF4525DFEAC3",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD"
  }
 ],
 "overlays": [
  "this.overlay_5781EA31_7B6F_0D2A_41DC_E453DC987B5E",
  "this.overlay_51E23BB6_7B7F_0316_41D6_7332126893A2"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_498C6B8C_7B2D_03FB_41CC_0B2A56422185",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 42.8,
  "class": "PanoramaCameraPosition",
  "pitch": -9.05
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_4914AB00_7B2D_0CEB_41D2_53D0DFCF8C0E",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 74.43,
  "class": "PanoramaCameraPosition",
  "pitch": -4.22
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021111622_0150_D",
 "id": "panorama_69AB9397_796D_0315_41B7_9C065D488C8E",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E"
  }
 ],
 "overlays": [
  "this.overlay_6D594C18_7955_051B_41DB_C58E7792026F",
  "this.overlay_60745A8B_7AED_0DFE_41BC_F88F16F99C20"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_4906DAEA_7B2D_0D3F_41D4_D111416ED019",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 83.07,
  "class": "PanoramaCameraPosition",
  "pitch": -9.55
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112448_0166_D (1)",
 "id": "panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6992C350_796B_036B_41C4_F8868E17ECB5"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6992C58E_796B_07F7_41CD_662E04B18AD0"
  }
 ],
 "overlays": [
  "this.overlay_5806D4CE_7B55_0576_418E_DFAD2199D53D",
  "this.overlay_4FA03274_7B77_7D2B_41D6_C06B2BF8C013"
 ]
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112414_0164_D",
 "id": "panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6992C350_796B_036B_41C4_F8868E17ECB5"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A"
  }
 ],
 "overlays": [
  "this.overlay_5B1E28BA_7B5D_0D1F_41C9_C2A6928AEACE",
  "this.overlay_4D58C6A3_7B6B_052E_41D8_4EB6E6DE8E92"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49EB5B18_7B2D_031A_41C9_9A9AE1C4F19C",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 87.11,
  "class": "PanoramaCameraPosition",
  "pitch": -4.27
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_424758F0_7B2D_0D2B_41CE_E9822CF4A4E1",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 79.99,
  "class": "PanoramaCameraPosition",
  "pitch": -5.46
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_45281846_7B2D_0D76_41D0_4B427DD002EB",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -91.97,
  "class": "PanoramaCameraPosition",
  "pitch": -8.91
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021113011_0173_D",
 "id": "panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6992EB17_796B_0315_41D3_3CADB092669C"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69920F45_796B_036A_41C3_BF4525DFEAC3"
  }
 ],
 "overlays": [
  "this.overlay_5755429C_7B6D_1D1A_41DF_2B98CB6C42F7",
  "this.overlay_4E5FE383_7B7D_03EE_41D9_33F4B1F0C26F"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_45CD5898_7B2D_0D1A_4167_A8EAD0E508B4",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 113.33,
  "class": "PanoramaCameraPosition",
  "pitch": -19.38
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021111321_0143_D",
 "id": "panorama_6995B291_796D_7DEA_41DB_00564A2B7E22",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69AE15BE_796B_0717_41D9_A76F6123097D"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089"
  }
 ],
 "overlays": [
  "this.overlay_6F19097D_7955_0F15_41DD_DD19B81950ED",
  "this.overlay_5C3E533E_7B55_0317_41C2_A8791BDD1541",
  "this.overlay_49F815CB_7B55_077E_41DF_2D76C7577127",
  "this.overlay_4934CD70_7B55_072A_41CA_ED053EFCF52A"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_492B0A9C_7B2D_0D1A_4195_2D160325F1AA",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -91.61,
  "class": "PanoramaCameraPosition",
  "pitch": -6.84
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_4993FBAE_7B2D_0336_41C4_A9F69185BDB9",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 81.28,
  "class": "PanoramaCameraPosition",
  "pitch": -1.33
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_426018E5_7B2D_0D2A_41C1_447AE856D16A",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -87.38,
  "class": "PanoramaCameraPosition",
  "pitch": -7.3
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_493B9AC9_7B2D_0D7A_41C2_3A16A2FEED5C",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 128.25,
  "class": "PanoramaCameraPosition",
  "pitch": -9.69
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_45FC8882_7B2D_0DEF_41D3_5A308D8746A6",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 83.62,
  "class": "PanoramaCameraPosition",
  "pitch": -12.4
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49C26B39_7B2D_031D_41D5_1FD8C87F3AC3",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -93.67,
  "class": "PanoramaCameraPosition",
  "pitch": -12.63
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_camera",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_491E2AF6_7B2D_0D17_41B6_BF6BA449E4F3",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -95.69,
  "class": "PanoramaCameraPosition",
  "pitch": -6.57
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021113210_0177_D",
 "id": "panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69920F45_796B_036A_41C3_BF4525DFEAC3"
  }
 ],
 "overlays": [
  "this.overlay_551BE588_7B6D_07FA_41DD_49CD24E373CD",
  "this.overlay_50AD9242_7B7D_3D6F_41C0_5C5B0BE56CED"
 ]
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021112250_0161_D",
 "id": "panorama_69925EC7_796B_0575_41B9_E0B3156F9749",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69AE15BE_796B_0717_41D9_A76F6123097D"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A"
  }
 ],
 "overlays": [
  "this.overlay_5D9039FF_7B5B_0F15_41C4_B83BAE0C9834",
  "this.overlay_4A14960A_7B6F_04FF_41D7_7E592F0C1E99"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_49BABB80_7B2D_03EB_41D8_8C537FECEBBD",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": -130.64,
  "class": "PanoramaCameraPosition",
  "pitch": -11.02
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_451E9876_7B2D_0D17_41C7_6D1F71446E65",
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ]
 },
 "initialPosition": {
  "yaw": 87.52,
  "class": "PanoramaCameraPosition",
  "pitch": -5.42
 }
},
{
 "class": "Panorama",
 "partial": false,
 "label": "CAM_20261021111950_0156_D",
 "id": "panorama_699251B6_796B_1F16_41D5_33A52B42ADCF",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "thumbnailUrl": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_t.jpg",
   "class": "CubicPanoramaFrame",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "tags": "ondemand",
      "height": 2560,
      "rowCount": 5
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "tags": "ondemand",
      "height": 1536,
      "rowCount": 3
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "tags": "ondemand",
      "height": 1024,
      "rowCount": 2
     },
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "rowCount": 1
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_t.jpg",
 "hfovMax": 130,
 "hfov": 360,
 "hfovMin": "135%",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_69924ED0_796B_056A_41CF_1ECD0E715416"
  }
 ],
 "overlays": [
  "this.overlay_6697A6D0_7AEB_056B_41DF_3286FF71F61A",
  "this.overlay_62B46F1D_7AF7_031A_41DB_9C74F24EB311"
 ]
},
{
 "id": "MainViewer",
 "playbackBarHeadBorderRadius": 0,
 "paddingLeft": 0,
 "toolTipOpacity": 1,
 "progressLeft": 0,
 "toolTipShadowBlurRadius": 3,
 "toolTipFontSize": "1.11vmin",
 "playbackBarProgressOpacity": 1,
 "toolTipBorderColor": "#767676",
 "toolTipTextShadowColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "playbackBarBorderSize": 0,
 "toolTipPaddingBottom": 4,
 "width": "100%",
 "playbackBarHeadBorderColor": "#000000",
 "minHeight": 50,
 "displayTooltipInTouchScreens": true,
 "playbackBarBackgroundOpacity": 1,
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "progressOpacity": 1,
 "progressRight": 0,
 "toolTipShadowHorizontalLength": 0,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadowColor": "#000000",
 "minWidth": 100,
 "toolTipFontWeight": "normal",
 "vrPointerSelectionTime": 2000,
 "toolTipTextShadowBlurRadius": 3,
 "transitionMode": "blending",
 "progressBottom": 0,
 "toolTipShadowColor": "#333333",
 "progressBackgroundOpacity": 1,
 "progressHeight": 10,
 "height": "100%",
 "firstTransitionDuration": 0,
 "transitionDuration": 500,
 "toolTipShadowOpacity": 1,
 "playbackBarHeadShadow": true,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "playbackBarOpacity": 1,
 "vrPointerColor": "#FFFFFF",
 "toolTipFontStyle": "normal",
 "playbackBarHeadShadowHorizontalLength": 0,
 "paddingBottom": 0,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "toolTipFontFamily": "Arial",
 "playbackBarHeadShadowOpacity": 0.7,
 "progressBarOpacity": 1,
 "progressBorderSize": 0,
 "propagateClick": false,
 "shadow": false,
 "playbackBarBorderColor": "#FFFFFF",
 "toolTipShadowVerticalLength": 0,
 "progressBorderRadius": 0,
 "class": "ViewerArea",
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "toolTipTextShadowOpacity": 0,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0
 ],
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "paddingRight": 0,
 "toolTipFontColor": "#606060",
 "playbackBarHeadHeight": 15,
 "progressBackgroundColorDirection": "vertical",
 "playbackBarBottom": 5,
 "progressBarBorderColor": "#000000",
 "progressBorderColor": "#000000",
 "toolTipBackgroundColor": "#F6F6F6",
 "playbackBarHeadOpacity": 1,
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarHeadShadowVerticalLength": 0,
 "toolTipBorderSize": 1,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "toolTipPaddingTop": 4,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipPaddingRight": 6,
 "playbackBarHeadWidth": 6,
 "toolTipPaddingLeft": 6,
 "playbackBarHeight": 10,
 "borderRadius": 0,
 "borderSize": 0,
 "playbackBarRight": 0,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipDisplayTime": 600,
 "progressBarBorderSize": 0,
 "playbackBarProgressBorderRadius": 0,
 "playbackBarProgressBorderSize": 0,
 "progressBarBorderRadius": 0,
 "data": {
  "name": "Main Viewer"
 },
 "toolTipBorderRadius": 3,
 "paddingTop": 0,
 "playbackBarBorderRadius": 0,
 "toolTipShadowSpread": 0,
 "playbackBarProgressBorderColor": "#000000"
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_699273BE_796B_0316_41D6_4AD338EFA869, this.camera_45B248C3_7B2D_0D6D_413E_AC555C20E0EE); this.mainPlayList.set('selectedIndex', 13)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 24.14,
   "yaw": -80.74,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -32.87
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_62B2CADA_7AED_0D1F_41D4_383D0042A591",
   "pitch": -32.87,
   "yaw": -80.74,
   "hfov": 24.14,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_66632D38_7AED_071B_41C3_F008E1579DDE",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_699251B6_796B_1F16_41D5_33A52B42ADCF, this.camera_4580C8CD_7B2D_0D75_41D0_EE9FBFE4C630); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 25.2,
   "yaw": 106.3,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -27.72
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_585E68C2_7AD5_0D6F_41C2_99B7E43984CA",
   "pitch": -27.72,
   "yaw": 106.3,
   "hfov": 25.2,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_652CD280_7AF5_1DEA_41D7_84B5A24AC71C",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A49F69_796D_033D_41D6_C4062D1DA39E, this.camera_45281846_7B2D_0D76_41D0_4B427DD002EB); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 21.17,
   "yaw": -81.5,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -34.6
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_6203812C_795B_1F3A_41D3_B024BA3D19FF",
   "pitch": -34.6,
   "yaw": -81.5,
   "hfov": 21.17,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6FD1197D_7957_0F15_41DC_7249B88D64FD",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089, this.camera_455A4823_7B2D_0D2E_41D0_00918FEB9E67); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 17.76,
   "yaw": 54.39,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -27.26
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_585458BA_7AD5_0D1F_41CC_827CBCFB52B5",
   "pitch": -27.26,
   "yaw": 54.39,
   "hfov": 17.76,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5F7294D5_7AD5_056A_41B4_925E3A21CA8A",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6995E87E_796D_0D17_41D7_53EC38658A8C, this.camera_49DB0B4D_7B2D_037A_41DD_3C48BB75F6EE); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 17.13,
   "yaw": -92.85,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -36.03
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_6203312C_795B_1F3A_41DA_CD4F2EE7F35A",
   "pitch": -36.03,
   "yaw": -92.85,
   "hfov": 17.13,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6ECED422_795B_052F_41DD_F25A46D8495C",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6995C597_796D_0715_41CB_D6821CFB58F8, this.camera_49AEFB5D_7B2D_031A_41AA_4730D5E3F1E7); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 12.86,
   "yaw": 166.15,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -46.28
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_5854A8BA_7AD5_0D1F_41D5_EA77D5DCA93F",
   "pitch": -46.28,
   "yaw": 166.15,
   "hfov": 12.86,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5EF8C529_7AEB_073D_41D5_82ABB6980AEA",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8, this.camera_493F3ABF_7B2D_0D15_41DB_50B0EBB525C8); this.mainPlayList.set('selectedIndex', 18)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 17.4,
   "yaw": -91.65,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -26.05
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_56E9EC1A_7B5F_051E_41BF_F1B6E91A0B6C",
   "pitch": -26.05,
   "yaw": -91.65,
   "hfov": 17.4,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5A1552A6_7B5F_1D36_419A_8BA2A404A03D",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69925EC7_796B_0575_41B9_E0B3156F9749, this.camera_493B9AC9_7B2D_0D7A_41C2_3A16A2FEED5C); this.mainPlayList.set('selectedIndex', 16)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 16.36,
   "yaw": 21.71,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -23.65
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F732EE0_7B55_052A_41C4_F1547D48ADAF",
   "pitch": -23.65,
   "yaw": 21.71,
   "hfov": 16.36,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_4A5C863D_7B6D_0515_41CF_D2AAFBE2B55E",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0, this.camera_426018E5_7B2D_0D2A_41C1_447AE856D16A); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 21.98,
   "yaw": -86.79,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -34.37
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_61FFD542_795B_076F_41BC_DBF09E285BF2",
   "pitch": -34.37,
   "yaw": -86.79,
   "hfov": 21.98,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6E7B0A59_795F_0D1A_41C5_4AA5C6328C54",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6995E87E_796D_0D17_41D7_53EC38658A8C, this.camera_4590F8D9_7B2D_0D1A_41D0_5CFC060975D9); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 19.76,
   "yaw": 97.67,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -28.02
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_585588BA_7AD5_0D1F_41B3_485F60868222",
   "pitch": -28.02,
   "yaw": 97.67,
   "hfov": 19.76,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_61B64C1D_7AED_051A_41DD_74CA6B201AE9",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6993F430_796B_052A_41D4_205FE1741E76, this.camera_4906DAEA_7B2D_0D3F_41D4_D111416ED019); this.mainPlayList.set('selectedIndex', 30)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 23.71,
   "yaw": -5.22,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -21.17
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F7E5EEB_7B55_053D_41DC_3D0B4CE8B4C7",
   "pitch": -21.17,
   "yaw": -5.22,
   "hfov": 23.71,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_52C40A1D_7B77_0D15_41C8_412D435E2476",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_699251B6_796B_1F16_41D5_33A52B42ADCF, this.camera_44C1E689_7B2D_05FD_41C5_39CE19085CD1); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 20.88,
   "yaw": -92.85,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -30.45
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_62B23ADA_7AED_0D1F_41C8_44073B53980B",
   "pitch": -30.45,
   "yaw": -92.85,
   "hfov": 20.88,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6615332E_7AD5_0336_41DC_64A767723A0F",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6F000601_796B_04ED_41CA_744F182BD40A, this.camera_44CFB666_7B2D_0536_41BF_A93C85DC9BA3); this.mainPlayList.set('selectedIndex', 9)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 20.89,
   "yaw": 91.46,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -30.42
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_5858B8C2_7AD5_0D6F_41BB_570C5365303D",
   "pitch": -30.42,
   "yaw": 91.46,
   "hfov": 20.89,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_62FA58AC_7AF7_0D3B_41D8_1ACC7AFD733C",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69AB9397_796D_0315_41B7_9C065D488C8E, this.camera_492B0A9C_7B2D_0D1A_4195_2D160325F1AA); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 26.23,
   "yaw": -87.24,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -30.9
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_61FE3542_795B_076F_41C9_8968EAFB59A7",
   "pitch": -30.9,
   "yaw": -87.24,
   "hfov": 26.23,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6DC4F792_795D_03EF_41DE_A726D13624D4",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30, this.camera_49214AB3_7B2D_0D2D_41B5_2E499066D2C0); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 16.69,
   "yaw": 95.86,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -27.11
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_585A18C0_7AD5_0D6B_418F_117B48CF5A18",
   "pitch": -27.11,
   "yaw": 95.86,
   "hfov": 16.69,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_612500AF_7AEF_7D35_41AA_A1B1A868F898",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6992EB17_796B_0315_41D3_3CADB092669C, this.camera_499A4BA2_7B2D_032F_41DA_254197338C0B); this.mainPlayList.set('selectedIndex', 24)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 25.09,
   "yaw": -91.79,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -25.62
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F77BEE7_7B55_0535_41CE_A762FA2D5BB9",
   "pitch": -25.62,
   "yaw": -91.79,
   "hfov": 25.09,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_566C58E2_7B55_0D2F_41D6_C26B978C3F62",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A2DF19_796B_031A_41CE_F9BF62525807, this.camera_4993FBAE_7B2D_0336_41C4_A9F69185BDB9); this.mainPlayList.set('selectedIndex', 22)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 17.52,
   "yaw": 80.1,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -26.97
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F771EE7_7B55_0535_41BB_FCA58AE070D6",
   "pitch": -26.97,
   "yaw": 80.1,
   "hfov": 17.52,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_4F582F11_7B7B_04EA_41DE_5F4C7E5D8689",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30, this.camera_4225F912_7B2D_0CEF_41AB_9F814D632649); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 22.11,
   "yaw": -68.32,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -35.73
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_61FF6542_795B_076F_41DD_831D7A0FA2C9",
   "pitch": -35.73,
   "yaw": -68.32,
   "hfov": 22.11,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6EDF35CC_795D_077B_41C4_70B9014B717D",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A49F69_796D_033D_41D6_C4062D1DA39E, this.camera_42559906_7B2D_0CF7_41D8_1C158087C8A6); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 13.88,
   "yaw": 111.89,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -33.48
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_585538BA_7AD5_0D1F_41CA_A8E47BD530A7",
   "pitch": -33.48,
   "yaw": 111.89,
   "hfov": 13.88,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5E5318F5_7AED_0D15_41CB_830A12DA4AD7",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69927D51_796B_076A_41DC_060732A4E497, this.camera_49F43B2B_7B2D_033E_41D2_6BCEBF8300BF); this.mainPlayList.set('selectedIndex', 14)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 21.43,
   "yaw": -100.71,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -32.56
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_42B7EE48_7B55_057B_41C9_1EAB045587C7",
   "pitch": -32.56,
   "yaw": -100.71,
   "hfov": 21.43,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_66E5721F_7AEF_FD16_41DC_4BB7FD493C9A",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4, this.camera_49E34B1A_7B2D_031E_41C4_1D06AA4EC7F6); this.mainPlayList.set('selectedIndex', 12)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 24.64,
   "yaw": 84.81,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -31.04
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_585EC8C2_7AD5_0D6F_419E_0326700C66DD",
   "pitch": -31.04,
   "yaw": 84.81,
   "hfov": 24.64,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_620859B6_7AFB_0F16_41C0_BCA137C10795",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69925EC7_796B_0575_41B9_E0B3156F9749, this.camera_49A7CB6E_7B2D_0337_41C8_BB5B317C4C02); this.mainPlayList.set('selectedIndex', 16)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 23.87,
   "yaw": -86.94,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -33.02
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_56EEDC1A_7B5F_051E_41C7_2098C512EFE9",
   "pitch": -33.02,
   "yaw": -86.94,
   "hfov": 23.87,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5D13943E_7B2B_0516_41C3_2FC7AA1621DF",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6995B291_796D_7DEA_41DB_00564A2B7E22, this.camera_49BABB80_7B2D_03EB_41D8_8C537FECEBBD); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 19.78,
   "yaw": 85.87,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -21.06
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F727EE0_7B55_052A_41D5_041DB08D5BFE",
   "pitch": -21.06,
   "yaw": 85.87,
   "hfov": 19.78,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_48252650_7B6B_056A_4179_268672729934",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB, this.camera_490F5AE1_7B2D_0D2A_41CE_5C6C77B02037); this.mainPlayList.set('selectedIndex', 20)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 19.28,
   "yaw": -87.84,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -24.55
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F75FEE7_7B55_0535_41C1_C984A7205190",
   "pitch": -24.55,
   "yaw": -87.84,
   "hfov": 19.28,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5B0B99E1_7B5B_0F2A_41D2_E93279078238",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8, this.camera_49325AD5_7B2D_0D6A_41D6_B4C1461584B6); this.mainPlayList.set('selectedIndex', 18)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 18.23,
   "yaw": 95.41,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -27.72
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F755EE7_7B55_0535_41DE_74972E37D38A",
   "pitch": -27.72,
   "yaw": 95.41,
   "hfov": 18.23,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_4C006506_7B75_04F6_41D4_24E622EA3AEC",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6995C597_796D_0715_41CB_D6821CFB58F8, this.camera_44DB36AB_7B2D_053E_41D3_A5E009F2CDA9); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 23.61,
   "yaw": -96.78,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -32.03
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_6203D12C_795B_1F3A_41DA_7BBA44987EDA",
   "pitch": -32.03,
   "yaw": -96.78,
   "hfov": 23.61,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6EF4C77C_7957_031B_41A4_0B5624D33255",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6995B291_796D_7DEA_41DB_00564A2B7E22, this.camera_44AE46CE_7B2D_0577_41D6_B0C54B4F9B46); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 24.6,
   "yaw": -8.42,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -27.87
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_5857A8BA_7AD5_0D1F_41BE_64FA2E5D4186",
   "pitch": -27.87,
   "yaw": -8.42,
   "hfov": 24.6,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5C62CA60_7AD7_0D2B_41B0_81C0764E7AD8",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6F000601_796B_04ED_41CA_744F182BD40A, this.camera_457627D4_7B2D_036A_41C4_00031863F905); this.mainPlayList.set('selectedIndex', 9)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 21.74,
   "yaw": -90.26,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -36.19
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_6BE9DE4A_7FD7_057E_41B2_475B59A391A3",
   "pitch": -36.19,
   "yaw": -90.26,
   "hfov": 21.74,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6950BB4A_7FD5_037F_41DB_D11CF6AD8215",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69AB9397_796D_0315_41B7_9C065D488C8E, this.camera_454B1801_7B2D_0CEA_41C4_56A95634A861); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 20.29,
   "yaw": 92.38,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -21.36
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_585BF8C0_7AD5_0D6B_41A6_E120AE0A45B9",
   "pitch": -21.36,
   "yaw": 92.38,
   "hfov": 20.29,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_63F5EDD3_7AEB_076E_41DA_DA240359ECE4",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63, this.camera_4538185D_7B2D_0D15_41C9_01BAED5EA9F6); this.mainPlayList.set('selectedIndex', 31)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 15.68,
   "yaw": -91.49,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -28.63
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F7D6EEB_7B55_053D_41D9_682014DDFD5D",
   "pitch": -28.63,
   "yaw": -91.49,
   "hfov": 15.68,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_520A58D4_7B75_0D6B_41D9_1DF272D03B0C",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A8FB81_796B_03ED_41B5_B532204A9801, this.camera_450EE86A_7B2D_0D3F_41CC_690175291AB0); this.mainPlayList.set('selectedIndex', 29)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 18.3,
   "yaw": 86.32,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -28.78
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F7EDEEB_7B55_053D_41DC_A1782905EF0F",
   "pitch": -28.78,
   "yaw": 86.32,
   "hfov": 18.3,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_53300D93_7B75_07ED_41DA_47D7AAAFB179",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD, this.camera_44805754_7B2D_036A_41C2_60CAB610D363); this.mainPlayList.set('selectedIndex', 25)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 20.27,
   "yaw": -90.42,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -16.82
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F789EE7_7B55_0535_41DD_F373720AA7C9",
   "pitch": -16.82,
   "yaw": -90.42,
   "hfov": 20.27,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5745E463_7B6B_052D_41CC_44B2B5630A86",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B, this.camera_449BC775_7B2D_032A_41C1_F51636EAD278); this.mainPlayList.set('selectedIndex', 23)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 18.38,
   "yaw": 86.32,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -28.33
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F780EE9_7B55_053D_41C9_2A8B03E1B40B",
   "pitch": -28.33,
   "yaw": 86.32,
   "hfov": 18.38,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_4E26A7C0_7B7B_036A_41BB_50F1366175B1",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A2DF19_796B_031A_41CE_F9BF62525807, this.camera_45D3B8AE_7B2D_0D36_41C0_DE42FEEA4650); this.mainPlayList.set('selectedIndex', 22)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 19.68,
   "yaw": -96.19,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -21.67
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F761EE7_7B55_0535_41DC_F8A63B02F59F",
   "pitch": -21.67,
   "yaw": -96.19,
   "hfov": 19.68,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_58AF06E7_7B57_0535_4191_50F181974BC6",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB, this.camera_45A238B8_7B2D_0D1A_41CE_2CC4F600AD3B); this.mainPlayList.set('selectedIndex', 20)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 21.23,
   "yaw": 71.48,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -32.24
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_45A5B79E_7B5B_0317_41DE_8EF295347CFC",
   "pitch": -32.24,
   "yaw": 71.48,
   "hfov": 21.23,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_48108C46_7B55_0577_41D0_9862B5D94BE2",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_699273BE_796B_0316_41D6_4AD338EFA869, this.camera_45FC8882_7B2D_0DEF_41D3_5A308D8746A6); this.mainPlayList.set('selectedIndex', 13)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 26.33,
   "yaw": 159.41,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -36.34
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_65ADDE1E_7AFD_0516_41D3_9EEBDC1BC3C6",
   "pitch": -36.34,
   "yaw": 159.41,
   "hfov": 26.33,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_64BFAF7E_7AF5_0317_41C6_2E2D38582324",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69924ED0_796B_056A_41CF_1ECD0E715416, this.camera_4235091C_7B2D_0F1A_41D8_4FF6FDDCFCB0); this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 24.78,
   "yaw": -90.27,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -28.33
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_62B5EADA_7AED_0D1F_41DD_098C71026C28",
   "pitch": -28.33,
   "yaw": -90.27,
   "hfov": 24.78,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_69FCF636_7AD7_0516_41B7_EDAEACB03E30",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E, this.camera_420BA920_7B2D_0F2A_415F_A6E0FE3A8690); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 23.89,
   "yaw": 94.79,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -24.85
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_585858C2_7AD5_0D6F_41D8_B448D47FB733",
   "pitch": -24.85,
   "yaw": 94.79,
   "hfov": 23.89,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_639D8667_7AF5_0535_41DE_ECD314C51376",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6993F430_796B_052A_41D4_205FE1741E76, this.camera_427778EF_7B2D_0D36_41D6_93AB7186281A); this.mainPlayList.set('selectedIndex', 30)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 17.68,
   "yaw": -75.29,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -29.39
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F7C2EEB_7B55_053D_41D4_C424AEFC70D9",
   "pitch": -29.39,
   "yaw": -75.29,
   "hfov": 17.68,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_525268C7_7B75_0D75_41BA_E3C84845B76E",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035, this.camera_424758F0_7B2D_0D2B_41CE_E9822CF4A4E1); this.mainPlayList.set('selectedIndex', 28)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 19.03,
   "yaw": 94.8,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -26.06
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F7D8EEB_7B55_053D_418F_15C1EFCA9AAA",
   "pitch": -26.06,
   "yaw": 94.8,
   "hfov": 19.03,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_50426501_7B7B_04EA_41C9_C0182B80A2AA",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A8FB81_796B_03ED_41B5_B532204A9801, this.camera_49875B97_7B2D_0315_41D4_64B5666094DE); this.mainPlayList.set('selectedIndex', 29)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 18.53,
   "yaw": -98.46,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -28.94
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F7B2EE9_7B55_053D_41C8_AE7BFF2F9FC8",
   "pitch": -28.94,
   "yaw": -98.46,
   "hfov": 18.53,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_55E44135_7B6B_3F15_41D7_CAC54AABCF1A",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB, this.camera_498C6B8C_7B2D_03FB_41CC_0B2A56422185); this.mainPlayList.set('selectedIndex', 27)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 18.51,
   "yaw": 82.24,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -30.44
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F7C9EE9_7B55_053D_41D1_4BB12587A8F8",
   "pitch": -30.44,
   "yaw": 82.24,
   "hfov": 18.51,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_500919FF_7B7B_0F16_41B4_DF67D549B83E",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B, this.camera_49ECCB0D_7B2D_0CFA_41A5_9877344F10A5); this.mainPlayList.set('selectedIndex', 23)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 17.46,
   "yaw": -104.35,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -29.08
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F766EE7_7B55_0535_41D1_94D6B03D2598",
   "pitch": -29.08,
   "yaw": -104.35,
   "hfov": 17.46,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_59C11E16_7B57_0517_41B6_D934D854BFFF",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6992C58E_796B_07F7_41CD_662E04B18AD0, this.camera_49EB5B18_7B2D_031A_41C9_9A9AE1C4F19C); this.mainPlayList.set('selectedIndex', 21)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 19.47,
   "yaw": 80.11,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -28.17
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F77DEE7_7B55_0535_41C7_92FFD393A23A",
   "pitch": -28.17,
   "yaw": 80.11,
   "hfov": 19.47,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_4F036D00_7B75_04EB_41D9_C24BD27887C7",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB, this.camera_4953BA8C_7B2D_0DFA_41D6_51005584250D); this.mainPlayList.set('selectedIndex', 27)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 17.83,
   "yaw": -100.25,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -29.98
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F7AFEE9_7B55_053D_41A7_E4A11FCC5424",
   "pitch": -29.98,
   "yaw": -100.25,
   "hfov": 17.83,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5781EA31_7B6F_0D2A_41DC_E453DC987B5E",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD, this.camera_492F8A9C_7B2D_0D1A_41D2_7C37677420DC); this.mainPlayList.set('selectedIndex', 25)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 16.27,
   "yaw": 74.21,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -28.18
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F7A5EE9_7B55_053D_41DD_36632B10771B",
   "pitch": -28.18,
   "yaw": 74.21,
   "hfov": 16.27,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_51E23BB6_7B7F_0316_41D6_7332126893A2",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E, this.camera_456377B4_7B2D_032B_41B7_04A23F41016C); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 19.88,
   "yaw": -91.49,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -33.73
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_6BE93E4A_7FD7_057E_41D8_C8B53F788789",
   "pitch": -33.73,
   "yaw": -91.49,
   "hfov": 19.88,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6D594C18_7955_051B_41DB_C58E7792026F",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0, this.camera_456EB79B_7B2D_031E_41CD_C1132001146F); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 20.4,
   "yaw": 88.9,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -24.39
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_585B68C0_7AD5_0D6B_41CF_36507CE93FA0",
   "pitch": -24.39,
   "yaw": 88.9,
   "hfov": 20.4,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_60745A8B_7AED_0DFE_41BC_F88F16F99C20",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6992C58E_796B_07F7_41CD_662E04B18AD0, this.camera_45C3E8A2_7B2D_0D2E_41BE_160E95F2E318); this.mainPlayList.set('selectedIndex', 21)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 17.55,
   "yaw": -98,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -25.01
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F76CEE7_7B55_0535_41D4_55D7BA8D477E",
   "pitch": -25.01,
   "yaw": -98,
   "hfov": 17.55,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5806D4CE_7B55_0576_418E_DFAD2199D53D",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6992C350_796B_036B_41C4_F8868E17ECB5, this.camera_45CD5898_7B2D_0D1A_4167_A8EAD0E508B4); this.mainPlayList.set('selectedIndex', 19)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 16.29,
   "yaw": -2.67,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -28.03
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F764EE7_7B55_0535_41B4_D4C3BC252B7D",
   "pitch": -28.03,
   "yaw": -2.67,
   "hfov": 16.29,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_4FA03274_7B77_7D2B_41D6_C06B2BF8C013",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6992C350_796B_036B_41C4_F8868E17ECB5, this.camera_44A796F0_7B2D_052B_41A6_9A03EF9DFE38); this.mainPlayList.set('selectedIndex', 19)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 20.01,
   "yaw": 81.62,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -23.33
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F74AEE0_7B55_052A_41D7_96CB00E21348",
   "pitch": -23.33,
   "yaw": 81.62,
   "hfov": 20.01,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5B1E28BA_7B5D_0D1F_41C9_C2A6928AEACE",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A, this.camera_44BB7706_7B2D_04F6_41D4_35F2CB3E433D); this.mainPlayList.set('selectedIndex', 17)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 23.64,
   "yaw": -13.56,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -23.19
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F747EE0_7B55_052A_41C2_D5CC8F953596",
   "pitch": -23.19,
   "yaw": -13.56,
   "hfov": 23.64,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_4D58C6A3_7B6B_052E_41D8_4EB6E6DE8E92",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69920F45_796B_036A_41C3_BF4525DFEAC3, this.camera_45ED4882_7B2D_0DEF_41BE_6D1800A3DB11); this.mainPlayList.set('selectedIndex', 26)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 15.66,
   "yaw": -169.87,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -28.79
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F798EE9_7B55_053D_41CA_63C1DF9FA37E",
   "pitch": -28.79,
   "yaw": -169.87,
   "hfov": 15.66,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5755429C_7B6D_1D1A_41DF_2B98CB6C42F7",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6992EB17_796B_0315_41D3_3CADB092669C, this.camera_451E9876_7B2D_0D17_41C7_6D1F71446E65); this.mainPlayList.set('selectedIndex', 24)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 16.24,
   "yaw": 2.66,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -28.48
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F796EE9_7B55_053D_41C0_3E2FEF0DD08E",
   "pitch": -28.48,
   "yaw": 2.66,
   "hfov": 16.24,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_4E5FE383_7B7D_03EE_41D9_33F4B1F0C26F",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089, this.camera_49C26B39_7B2D_031D_41D5_1FD8C87F3AC3); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 20.24,
   "yaw": -137.47,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -33.32
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F1AF406_7B2B_04F6_41A7_8A73A01F81BE",
   "pitch": -33.32,
   "yaw": -137.47,
   "hfov": 20.24,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6F19097D_7955_0F15_41DD_DD19B81950ED",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69AE15BE_796B_0717_41D9_A76F6123097D, this.camera_49CF5B39_7B2D_031D_41D1_8F6177C013A6); this.mainPlayList.set('selectedIndex', 15)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 16.83,
   "yaw": 114.03,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -19.55
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_56EEE156_7B5D_3F17_41D5_612CC275FA7D",
   "pitch": -19.55,
   "yaw": 114.03,
   "hfov": 16.83,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5C3E533E_7B55_0317_41C2_A8791BDD1541",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 18
     }
    ]
   },
   "hfov": 5.5,
   "yaw": -76.61,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 6.25
  }
 ],
 "items": [
  {
   "hfov": 5.5,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0_HS_2_0.png",
      "width": 119,
      "class": "ImageResourceLevel",
      "height": 139
     }
    ]
   },
   "pitch": 6.25,
   "yaw": -76.61,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_49F815CB_7B55_077E_41DF_2D76C7577127",
 "data": {
  "label": "Image"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0_HS_3_0_map.gif",
      "width": 62,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 27.06,
   "yaw": -59.86,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 6.58
  }
 ],
 "items": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0_HS_3_0.png",
      "width": 588,
      "class": "ImageResourceLevel",
      "height": 151
     }
    ]
   },
   "pitch": 6.58,
   "yaw": -59.86,
   "hfov": 27.06,
   "distance": 50,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_4934CD70_7B55_072A_41CA_ED053EFCF52A",
 "data": {
  "label": "Umi Khairunnisa"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035, this.camera_491E2AF6_7B2D_0D17_41B6_BF6BA449E4F3); this.mainPlayList.set('selectedIndex', 28)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 13.91,
   "yaw": -131.73,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -33.26
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F7BCEE9_7B55_053D_41CB_3126A7D0DDD1",
   "pitch": -33.26,
   "yaw": -131.73,
   "hfov": 13.91,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_551BE588_7B6D_07FA_41DD_49CD24E373CD",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69920F45_796B_036A_41C3_BF4525DFEAC3, this.camera_4914AB00_7B2D_0CEB_41D2_53D0DFCF8C0E); this.mainPlayList.set('selectedIndex', 26)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 15.12,
   "yaw": 46.68,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -24.7
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F7BBEE9_7B55_053D_41C6_1EBA15F7BC1C",
   "pitch": -24.7,
   "yaw": 46.68,
   "hfov": 15.12,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_50AD9242_7B7D_3D6F_41C0_5C5B0BE56CED",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A, this.camera_467F9BC4_7B2D_036A_41C4_5CAD0C2581F6); this.mainPlayList.set('selectedIndex', 17)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 18.65,
   "yaw": 39.42,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -23.05
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_56F51162_7B5D_3F2F_41D6_46F517510146",
   "pitch": -23.05,
   "yaw": 39.42,
   "hfov": 18.65,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_5D9039FF_7B5B_0F15_41C4_B83BAE0C9834",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69AE15BE_796B_0717_41D9_A76F6123097D, this.camera_4666DBB8_7B2D_031A_41D7_FC78F364DB27); this.mainPlayList.set('selectedIndex', 15)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 18.99,
   "yaw": 126.12,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -20.46
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_3F738EE0_7B55_052A_41DD_CDC1395DC527",
   "pitch": -20.46,
   "yaw": 126.12,
   "hfov": 18.99,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_4A14960A_7B6F_04FF_41D7_7E592F0C1E99",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4, this.camera_448E3735_7B2D_0315_41D5_E9EC02E17B88); this.mainPlayList.set('selectedIndex', 12)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0_HS_0_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 22.77,
   "yaw": -79.22,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -33.3
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_62B25ADA_7AED_0D1F_41C1_8648E0DC1FAA",
   "pitch": -33.3,
   "yaw": -79.22,
   "hfov": 22.77,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6697A6D0_7AEB_056B_41DF_3286FF71F61A",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0_HS_1_0_0_map.gif",
      "width": 38,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "hfov": 22.5,
   "yaw": 110.68,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -27.73
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_585938C2_7AD5_0D6F_41DB_9D0644322118",
   "pitch": -27.73,
   "yaw": 110.68,
   "hfov": 22.5,
   "distance": 100,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_62B46F1D_7AF7_031A_41DB_9C74F24EB311",
 "data": {
  "label": "Arrow 04c"
 }
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_62B2CADA_7AED_0D1F_41D4_383D0042A591",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A8CAC2_796B_0D6E_41D3_3B1B12FA14A4_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_585E68C2_7AD5_0D6F_41C2_99B7E43984CA",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_6203812C_795B_1F3A_41D3_B024BA3D19FF",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6995C597_796D_0715_41CB_D6821CFB58F8_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_585458BA_7AD5_0D1F_41CC_827CBCFB52B5",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_6203312C_795B_1F3A_41DA_CD4F2EE7F35A",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A49F69_796D_033D_41D6_C4062D1DA39E_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_5854A8BA_7AD5_0D1F_41D5_EA77D5DCA93F",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_56E9EC1A_7B5F_051E_41BF_F1B6E91A0B6C",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6992519B_796B_7F1D_41BF_F3D08A4D375A_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F732EE0_7B55_052A_41C4_F1547D48ADAF",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_61FFD542_795B_076F_41BC_DBF09E285BF2",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69ABC148_796D_3F7B_41D7_B80645B3AA30_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_585588BA_7AD5_0D1F_41B3_485F60868222",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69AFDDD2_796B_076E_41DD_99F2A92D9B63_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F7E5EEB_7B55_053D_41DC_3D0B4CE8B4C7",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_62B23ADA_7AED_0D1F_41C8_44073B53980B",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69924ED0_796B_056A_41CF_1ECD0E715416_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_5858B8C2_7AD5_0D6F_41BB_570C5365303D",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_61FE3542_795B_076F_41C9_8968EAFB59A7",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6995DA56_796D_0D17_41D8_BA80BCD5D3D0_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_585A18C0_7AD5_0D6B_418F_117B48CF5A18",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F77BEE7_7B55_0535_41CE_A762FA2D5BB9",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A291E2_796B_1F2E_41D0_1B7EFDED8A4B_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F771EE7_7B55_0535_41BB_FCA58AE070D6",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_61FF6542_795B_076F_41DD_831D7A0FA2C9",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6995E87E_796D_0D17_41D7_53EC38658A8C_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_585538BA_7AD5_0D1F_41CA_A8E47BD530A7",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_42B7EE48_7B55_057B_41C9_1EAB045587C7",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_699273BE_796B_0316_41D6_4AD338EFA869_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_585EC8C2_7AD5_0D6F_419E_0326700C66DD",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_56EEDC1A_7B5F_051E_41C7_2098C512EFE9",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69AE15BE_796B_0717_41D9_A76F6123097D_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F727EE0_7B55_052A_41D5_041DB08D5BFE",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F75FEE7_7B55_0535_41C1_C984A7205190",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6992C350_796B_036B_41C4_F8868E17ECB5_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F755EE7_7B55_0535_41DE_74972E37D38A",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_6203D12C_795B_1F3A_41DA_7BBA44987EDA",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A94BD9_796D_031D_41CB_0B5CEE9C9089_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_5857A8BA_7AD5_0D1F_41BE_64FA2E5D4186",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_6BE9DE4A_7FD7_057E_41B2_475B59A391A3",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6995AC9B_796D_051E_41D9_AF0A823CA37E_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_585BF8C0_7AD5_0D6B_41A6_E120AE0A45B9",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F7D6EEB_7B55_053D_41D9_682014DDFD5D",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6993F430_796B_052A_41D4_205FE1741E76_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F7EDEEB_7B55_053D_41DC_A1782905EF0F",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F789EE7_7B55_0535_41DD_F373720AA7C9",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6992EB17_796B_0315_41D3_3CADB092669C_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F780EE9_7B55_053D_41C9_2A8B03E1B40B",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F761EE7_7B55_0535_41DC_F8A63B02F59F",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6992C58E_796B_07F7_41CD_662E04B18AD0_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_45A5B79E_7B5B_0317_41DE_8EF295347CFC",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69927D51_796B_076A_41DC_060732A4E497_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_65ADDE1E_7AFD_0516_41D3_9EEBDC1BC3C6",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_62B5EADA_7AED_0D1F_41DD_098C71026C28",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6F000601_796B_04ED_41CA_744F182BD40A_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_585858C2_7AD5_0D6F_41D8_B448D47FB733",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F7C2EEB_7B55_053D_41D4_C424AEFC70D9",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A8FB81_796B_03ED_41B5_B532204A9801_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F7D8EEB_7B55_053D_418F_15C1EFCA9AAA",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F7B2EE9_7B55_053D_41C8_AE7BFF2F9FC8",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6993E1FD_796B_3F1A_41DD_56494B5BB035_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F7C9EE9_7B55_053D_41D1_4BB12587A8F8",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F766EE7_7B55_0535_41D1_94D6B03D2598",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A2DF19_796B_031A_41CE_F9BF62525807_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F77DEE7_7B55_0535_41C7_92FFD393A23A",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F7AFEE9_7B55_053D_41A7_E4A11FCC5424",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69920F45_796B_036A_41C3_BF4525DFEAC3_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F7A5EE9_7B55_053D_41DD_36632B10771B",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_6BE93E4A_7FD7_057E_41D8_C8B53F788789",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69AB9397_796D_0315_41B7_9C065D488C8E_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_585B68C0_7AD5_0D6B_41CF_36507CE93FA0",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F76CEE7_7B55_0535_41D4_55D7BA8D477E",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69AC4D1B_796B_071E_41BB_39AA338FB7FB_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F764EE7_7B55_0535_41B4_D4C3BC252B7D",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F74AEE0_7B55_052A_41D7_96CB00E21348",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69A96AB7_796B_0D15_41DD_BE1606571EC8_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F747EE0_7B55_052A_41C2_D5CC8F953596",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F798EE9_7B55_053D_41CA_63C1DF9FA37E",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69AE740F_796B_04F6_41D5_D99E9A0D1FBD_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F796EE9_7B55_053D_41C0_3E2FEF0DD08E",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F1AF406_7B2B_04F6_41A7_8A73A01F81BE",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_6995B291_796D_7DEA_41DB_00564A2B7E22_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_56EEE156_7B5D_3F17_41D5_612CC275FA7D",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F7BCEE9_7B55_053D_41CB_3126A7D0DDD1",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69AC388B_796B_0DFD_41B7_CC5BE32EFACB_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F7BBEE9_7B55_053D_41C6_1EBA15F7BC1C",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_56F51162_7B5D_3F2F_41D6_46F517510146",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_69925EC7_796B_0575_41B9_E0B3156F9749_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_3F738EE0_7B55_052A_41DD_CDC1395DC527",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0_HS_0_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_62B25ADA_7AED_0D1F_41C1_8648E0DC1FAA",
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "colCount": 4,
 "frameCount": 21,
 "levels": [
  {
   "url": "media/panorama_699251B6_796B_1F16_41D5_33A52B42ADCF_0_HS_1_0.png",
   "width": 480,
   "class": "ImageResourceLevel",
   "height": 300
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_585938C2_7AD5_0D6F_41DB_9D0644322118",
 "class": "AnimatedImageResource",
 "rowCount": 6
}],
 "overflow": "visible",
 "vrPolyfillScale": 0.5,
 "minWidth": 20,
 "mobileMipmappingEnabled": false,
 "mouseWheelEnabled": true,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "layout": "absolute",
 "gap": 10,
 "borderRadius": 0,
 "borderSize": 0,
 "height": "100%",
 "paddingBottom": 0,
 "defaultVRPointer": "laser",
 "propagateClick": false,
 "data": {
  "name": "Player17005"
 },
 "shadow": false,
 "verticalAlign": "top",
 "paddingTop": 0,
 "scripts": {
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "unregisterKey": function(key){  delete window[key]; },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "getKey": function(key){  return window[key]; },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "existsKey": function(key){  return key in window; },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "registerKey": function(key, value){  window[key] = value; },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); }
 },
 "class": "Player"
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
