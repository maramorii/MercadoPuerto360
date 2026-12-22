var APP_DATA = {
  "scenes": [
    {
      "id": "0-sur",
      "name": "Sur",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.4490084554269096,
          "pitch": 0.04088918785667772,
          "rotation": 0,
          "target": "1-sur_medio_oeste"
        },
        {
          "yaw": -1.5116138938599821,
          "pitch": 0.028352008720791133,
          "rotation": 0,
          "target": "2-sur-medio-este"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-sur_medio_oeste",
      "name": "Sur_medio_oeste",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.5276571354152502,
          "pitch": 0.00790097530702738,
          "rotation": 0,
          "target": "0-sur"
        },
        {
          "yaw": 1.4373230325112685,
          "pitch": 0.013282833545234851,
          "rotation": 0,
          "target": "4-suroeste"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-sur-medio-este",
      "name": "Sur medio este",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.451241056154469,
          "pitch": 0.04885072433621396,
          "rotation": 0,
          "target": "3-sureste"
        },
        {
          "yaw": 1.4758302370516487,
          "pitch": 0.03674310287089,
          "rotation": 0,
          "target": "0-sur"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-sureste",
      "name": "Sureste",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.7297749142407497,
          "pitch": 0.037787896934258214,
          "rotation": 0,
          "target": "2-sur-medio-este"
        },
        {
          "yaw": -0.815965934999582,
          "pitch": 0.02675342764116806,
          "rotation": 0,
          "target": "5-este-medio-sur"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-suroeste",
      "name": "Suroeste",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.7712426850391285,
          "pitch": 0.009141355521748551,
          "rotation": 0,
          "target": "1-sur_medio_oeste"
        },
        {
          "yaw": 0.3590552790072117,
          "pitch": 0.034294562524500805,
          "rotation": 0,
          "target": "16-oeste-medio-sur"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-este-medio-sur",
      "name": "Este medio sur",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.6197332481652813,
          "pitch": 0.055221182053124096,
          "rotation": 0,
          "target": "3-sureste"
        },
        {
          "yaw": -1.0161022044034063,
          "pitch": 0.03367420066380333,
          "rotation": 0,
          "target": "6-este"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-este",
      "name": "Este",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.4214642778789575,
          "pitch": 0.04257163710514966,
          "rotation": 0,
          "target": "7-este-medio-norte"
        },
        {
          "yaw": -0.9676642484124525,
          "pitch": 0.06291322440435465,
          "rotation": 0,
          "target": "5-este-medio-sur"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-este-medio-norte",
      "name": "Este medio Norte",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.7124713902752688,
          "pitch": 0.03396152235384342,
          "rotation": 0,
          "target": "8-noreste"
        },
        {
          "yaw": -1.5700818950808344,
          "pitch": 0.019838257031398854,
          "rotation": 0,
          "target": "6-este"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-noreste",
      "name": "Noreste",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.24136129348228863,
          "pitch": 0.0439777071580032,
          "rotation": 0,
          "target": "7-este-medio-norte"
        },
        {
          "yaw": -0.8775645923410238,
          "pitch": 0.04560295634385625,
          "rotation": 0,
          "target": "9-norte-medio-este"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-norte-medio-este",
      "name": "Norte medio este",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "yaw": -3.022177582710597,
        "pitch": 0.09517712221734165,
        "fov": 1.3570600311445966
      },
      "linkHotspots": [
        {
          "yaw": -1.6584459918955883,
          "pitch": 0.05306080107934186,
          "rotation": 0,
          "target": "10-norte"
        },
        {
          "yaw": 1.6089191955724704,
          "pitch": 0.06125319155469455,
          "rotation": 0,
          "target": "8-noreste"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-norte",
      "name": "Norte",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "yaw": -0.0392014526988369,
        "pitch": 0.05839430031017123,
        "fov": 1.3570600311445966
      },
      "linkHotspots": [
        {
          "yaw": 1.5980511805242124,
          "pitch": 0.026026194639179323,
          "rotation": 0,
          "target": "9-norte-medio-este"
        },
        {
          "yaw": -1.6274666070734387,
          "pitch": 0.046082952265473764,
          "rotation": 0,
          "target": "11-norte-medio-oeste"
        },
        {
          "yaw": 3.124897116221195,
          "pitch": 0.009475295629504998,
          "rotation": 0,
          "target": "15-norte-norte"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-norte-medio-oeste",
      "name": "Norte medio oeste",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.5006759174236635,
          "pitch": 0.04623207935710738,
          "rotation": 0,
          "target": "12-noroeste"
        },
        {
          "yaw": 1.615040236534874,
          "pitch": 0.049615888163939914,
          "rotation": 0,
          "target": "10-norte"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-noroeste",
      "name": "Noroeste",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.31316281693525383,
          "pitch": -0.0037985524497141654,
          "rotation": 0,
          "target": "13-oeste-medio-norte-"
        },
        {
          "yaw": 0.8683393065144251,
          "pitch": 0.02989025378531096,
          "rotation": 0,
          "target": "11-norte-medio-oeste"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-oeste-medio-norte-",
      "name": "Oeste medio norte ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.6927788640150254,
          "pitch": 0.00352245938057294,
          "rotation": 0,
          "target": "14-oeste-"
        },
        {
          "yaw": -0.05861544486841552,
          "pitch": 0.0009111418845915153,
          "rotation": 0,
          "target": "12-noroeste"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-oeste-",
      "name": "Oeste ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.1013346419561625,
          "pitch": 0.1191823456320904,
          "rotation": 0,
          "target": "13-oeste-medio-norte-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-norte-norte",
      "name": "Norte Norte",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.03482240111885737,
          "pitch": 0.03092127295524172,
          "rotation": 0,
          "target": "10-norte"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-oeste-medio-sur",
      "name": "Oeste medio sur",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5469083043768599,
          "pitch": 0.012790523508270368,
          "rotation": 0,
          "target": "4-suroeste"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
