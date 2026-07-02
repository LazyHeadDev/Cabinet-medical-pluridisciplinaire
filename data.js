var APP_DATA = {
  "scenes": [
    {
      "id": "0-entrance",
      "name": "Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1500,
      "initialViewParameters": {
        "yaw": -0.7286480507244697,
        "pitch": -0.10160723015877515,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 1.5490441578574377,
          "pitch": 0.02932184338206234,
          "rotation": 0,
          "target": "1-waiting-area"
        },
        {
          "yaw": 2.6408555256561774,
          "pitch": 0.2961118725636389,
          "rotation": 0,
          "target": "3-doctors-office-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-waiting-area",
      "name": "Waiting Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1500,
      "initialViewParameters": {
        "yaw": -1.5065973148533356,
        "pitch": 0.12375772836131915,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -1.5921933427326707,
          "pitch": 0.060755588251401704,
          "rotation": 0,
          "target": "0-entrance"
        },
        {
          "yaw": -2.283876386197811,
          "pitch": 0.10299054777586036,
          "rotation": 0,
          "target": "2-doctors-office-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-doctors-office-",
      "name": "Doctor's office ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1500,
      "initialViewParameters": {
        "yaw": 1.565384759973707,
        "pitch": 0.7107883694747841,
        "fov": 1.3145843406188018
      },
      "linkHotspots": [
        {
          "yaw": -1.5693558624670985,
          "pitch": 0.05696882317979757,
          "rotation": 0,
          "target": "3-doctors-office-2"
        },
        {
          "yaw": 0.9632783085637051,
          "pitch": 0.07307419170832574,
          "rotation": 0,
          "target": "1-waiting-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-doctors-office-2",
      "name": "Doctor's office 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1500,
      "initialViewParameters": {
        "yaw": 2.1563062230849948,
        "pitch": 0.19263767912993401,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.09088985734419097,
          "pitch": 0.23039003997863006,
          "rotation": 0,
          "target": "0-entrance"
        },
        {
          "yaw": 1.5561807354561852,
          "pitch": 0.029500453932859827,
          "rotation": 0,
          "target": "2-doctors-office-"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
