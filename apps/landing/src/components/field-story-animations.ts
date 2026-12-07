import {
  type Point,
  amber,
  composition,
  dim,
  dot,
  emerge,
  fill,
  fixed,
  green,
  group,
  ink,
  layer,
  mint,
  path,
  position,
  rect,
  scalar,
  steel,
  stroke,
  trim,
} from "./walkthrough-lottie";

function trace(points: Point[], color: number[], start: number, end: number) {
  return group(path(points), stroke(color, 2.4), trim(start, end));
}

function stage() {
  return layer(
    "Drafting grid",
    [
      group(
        ...Array.from({ length: 13 }, (_, i) =>
          path([
            [40 + i * 40, 36],
            [40 + i * 40, 294],
          ]),
        ),
        ...Array.from({ length: 8 }, (_, i) =>
          path([
            [28, 42 + i * 35],
            [532, 42 + i * 35],
          ]),
        ),
        stroke(dim, 1, 26),
      ),
    ],
    fixed(100),
    position([
      [0, [4, 0]],
      [190, [-4, 2]],
    ]),
  );
}

function cabinet(x: number, y: number) {
  return [
    group(
      ...Array.from({ length: 7 }, (_, i) =>
        path([
          [x + 11, y + 49 + i * 5],
          [x + 39, y + 49 + i * 5],
        ]),
      ),
      rect(x + 11, y + 17, 28, 13, 2),
      path([
        [x + 51, y + 8],
        [x + 51, y + 101],
      ]),
      stroke(mint, 1.2),
    ),
    group(rect(x, y, 59, 103, 3), stroke(mint, 1.8), fill(steel)),
    group(
      path(
        [
          [x + 59, y],
          [x + 74, y - 11],
          [x + 74, y + 92],
          [x + 59, y + 103],
        ],
        true,
      ),
      stroke(dim, 1.5),
      fill(ink),
    ),
    group(
      path(
        [
          [x, y],
          [x + 15, y - 11],
          [x + 74, y - 11],
          [x + 59, y],
        ],
        true,
      ),
      stroke(mint, 1.5),
      fill(steel),
    ),
  ];
}

export function makeDeliveryAnimation() {
  const cabinetFrontLeft = 393;
  const cabinetFrontRight = 455;
  const cabinetFrontTop = 120;
  const cabinetFrontBottom = 218;
  const cabinetSideRight = 472;
  const alertX = (cabinetFrontLeft + cabinetFrontRight) / 2;
  const alertY = (cabinetFrontTop + cabinetFrontBottom) / 2;

  return composition([
    layer(
      "Missing cabinet outline",
      [
        group(
          path([
            [alertX, alertY - 8],
            [alertX, alertY + 2],
          ]),
          stroke(amber, 2),
        ),
        group(dot(alertX, alertY + 7, 3), fill(amber)),
        group(
          ...Array.from({ length: 8 }, (_, i) =>
            path([
              [399 + i * 9, 218],
              [404 + i * 9, 218],
            ]),
          ),
          stroke(amber, 2),
        ),
        group(
          path([
            [cabinetFrontLeft, cabinetFrontBottom],
            [cabinetFrontLeft, cabinetFrontTop],
            [cabinetFrontRight, cabinetFrontTop],
            [cabinetSideRight, 108],
            [cabinetSideRight, 207],
            [cabinetFrontRight, cabinetFrontBottom],
            [cabinetFrontRight, cabinetFrontTop],
          ]),
          path([
            [cabinetFrontLeft, cabinetFrontTop],
            [410, 108],
            [cabinetSideRight, 108],
          ]),
          stroke(amber, 1.7),
        ),
        group(dot(alertX, alertY, 32), stroke(amber, 1.3), fill(ink)),
      ],
      emerge(194, 212),
    ),
    layer("Reconcile against the order", [
      trace(
        [
          [417, 76],
          [417, 96],
          [285, 96],
          [285, 140],
        ],
        green,
        161,
        188,
      ),
      trace(
        [
          [363, 76],
          [363, 162],
          [350, 162],
        ],
        green,
        151,
        179,
      ),
      trace(
        [
          [471, 75],
          [471, 97],
          [492, 97],
          [492, alertY],
          [cabinetSideRight, alertY],
        ],
        amber,
        199,
        225,
      ),
      trace(
        [
          [cabinetSideRight + 6, alertY - 4],
          [cabinetSideRight, alertY],
          [cabinetSideRight + 6, alertY + 4],
        ],
        amber,
        225,
        231,
      ),
    ]),
    layer(
      "Purchase order with three required components",
      [
        group(
          rect(343, 57, 40, 18, 3),
          rect(397, 57, 40, 18, 3),
          rect(451, 57, 40, 18, 3),
          stroke(mint),
        ),
        group(rect(326, 41, 182, 51, 4), stroke(dim, 1.5), fill(ink)),
      ],
      emerge(88, 108),
      position([
        [88, [0, -12]],
        [108, [0, 0]],
      ]),
    ),
    layer(
      "Bypass panel unloaded beside the UPS",
      [
        group(
          rect(277, 150, 14, 11, 2),
          path([
            [278, 172],
            [289, 172],
          ]),
          stroke(mint),
        ),
        group(rect(271, 140, 27, 77, 3), stroke(mint, 1.6), fill(steel)),
      ],
      emerge(113, 130),
      position([
        [113, [-30, 0]],
        [130, [0, 0]],
      ]),
    ),
    layer(
      "UPS rolls off the truck",
      cabinet(184, 115),
      fixed(100),
      position([
        [0, [0, 0]],
        [46, [0, 0]],
        [66, [70, 0]],
        [94, [125, 0]],
      ]),
    ),
    layer(
      "Truck and wheels",
      [
        group(dot(90, 225, 31), dot(210, 225, 31), stroke(mint, 2), fill(ink)),
        group(rect(112, 120, 111, 85), stroke(dim, 1.4), fill(ink)),
        group(
          path(
            [
              [58, 154],
              [71, 137],
              [92, 137],
              [92, 154],
            ],
            true,
          ),
          stroke(dim, 1.4),
          fill(ink),
        ),
        group(
          path(
            [
              [45, 218],
              [45, 158],
              [65, 129],
              [99, 129],
              [99, 108],
              [236, 108],
              [236, 218],
            ],
            true,
          ),
          stroke(mint, 1.6),
          fill(steel),
        ),
      ],
      emerge(0, 18),
      position([
        [0, [-45, 0]],
        [24, [0, 0]],
      ]),
    ),
    layer("Dock lane", [
      group(
        path([
          [34, 242],
          [526, 242],
        ]),
        path([
          [273, 217],
          [300, 217],
          [321, 227],
          [364, 227],
        ]),
        stroke(dim, 1.8),
      ),
      group(
        ...Array.from({ length: 12 }, (_, i) =>
          path([
            [43 + i * 39, 252],
            [60 + i * 39, 252],
          ]),
        ),
        stroke(dim, 1),
      ),
    ]),
    stage(),
  ]);
}

function sheet(x: number, y: number) {
  return [
    group(
      ...Array.from({ length: 5 }, (_, i) =>
        path([
          [x + 14, y + 33 + i * 11],
          [x + 53 + (i % 2) * 22, y + 33 + i * 11],
        ]),
      ),
      stroke(dim, 2),
    ),
    group(rect(x, y, 101, 103, 4), stroke(mint, 1.4), fill(ink)),
  ];
}

export function makeVoiceAnimation() {
  const heights = [13, 28, 19, 51, 31, 63, 38, 22, 47, 18, 31, 11];
  return composition([
    layer(
      "Approval check",
      [
        trace(
          [
            [438, 162],
            [451, 175],
            [475, 149],
          ],
          green,
          205,
          225,
        ),
        group(dot(456, 164, 67), stroke(green, 1.7), fill(ink)),
      ],
      emerge(193, 205),
      position([
        [193, [0, -17]],
        [211, [0, 0]],
      ]),
    ),
    layer(
      "Approved record linked to the audit log",
      [
        trace(
          [
            [457, 200],
            [457, 242],
            [507, 242],
          ],
          green,
          224,
          246,
        ),
        group(rect(451, 237, 12, 10, 2), fill(green)),
      ],
      emerge(223, 235),
    ),
    layer(
      "Review gate",
      [
        group(
          path(
            [
              [436, 180],
              [436, 161],
              [470, 161],
              [470, 180],
            ],
            true,
          ),
          stroke(amber, 1.8),
        ),
        group(rect(443, 149, 20, 15, 7), stroke(amber, 1.8)),
        group(rect(398, 111, 114, 101, 5), stroke(dim, 1.5), fill(steel)),
      ],
      emerge(145, 163),
    ),
    layer(
      "Timestamped claim on the transcript",
      [
        trace(
          [
            [235, 160],
            [307, 160],
          ],
          green,
          86,
          112,
        ),
        group(dot(231, 160, 7), fill(green)),
      ],
      emerge(85, 96),
    ),
    layer("Proposed change connects to review", [
      trace(
        [
          [317, 160],
          [354, 160],
          [354, 161],
          [398, 161],
        ],
        amber,
        142,
        170,
      ),
    ]),
    layer("Claim leaves the voice waveform", [
      trace(
        [
          [174, 158],
          [213, 158],
        ],
        mint,
        60,
        79,
      ),
    ]),
    layer(
      "Transcript sheet",
      sheet(216, 112),
      emerge(63, 82),
      position([
        [63, [0, 12]],
        [82, [0, 0]],
      ]),
    ),
    ...heights.map((height, index) =>
      layer(
        "Voice waveform",
        [
          group(
            path([
              [46 + index * 11, 159 - height / 2],
              [46 + index * 11, 159 + height / 2],
            ]),
            stroke(index % 3 === 0 ? green : mint, 3),
          ),
        ],
        scalar([
          [index * 3, 0],
          [index * 3 + 15, 100],
          [66, 100],
          [91, 52],
        ]),
      ),
    ),
    layer("Waveform baseline", [
      group(
        path([
          [39, 159],
          [175, 159],
        ]),
        stroke(dim),
      ),
    ]),
    stage(),
  ]);
}

export function makeRetakeAnimation() {
  return composition([
    layer(
      "Straight-on framing guide",
      [
        trace(
          [
            [213, 132],
            [213, 109],
            [240, 109],
          ],
          green,
          188,
          212,
        ),
        trace(
          [
            [322, 109],
            [349, 109],
            [349, 132],
          ],
          green,
          192,
          216,
        ),
        trace(
          [
            [213, 189],
            [213, 214],
            [240, 214],
          ],
          green,
          195,
          219,
        ),
        trace(
          [
            [322, 214],
            [349, 214],
            [349, 189],
          ],
          green,
          198,
          222,
        ),
        group(
          path([
            [279, 154],
            [279, 170],
          ]),
          path([
            [271, 162],
            [287, 162],
          ]),
          stroke(mint, 1.4),
        ),
      ],
      emerge(187, 207),
    ),
    layer(
      "Illustrated rating plate aligned inside viewfinder",
      [
        group(
          path([
            [237, 137],
            [325, 137],
          ]),
          path([
            [237, 184],
            [325, 184],
          ]),
          dot(239, 129, 4),
          dot(323, 129, 4),
          dot(239, 192, 4),
          dot(323, 192, 4),
          stroke(dim, 1.2),
        ),
        group(rect(226, 121, 110, 81, 3), stroke(mint, 1.6), fill(steel)),
      ],
      emerge(171, 191),
      position([
        [171, [0, 11]],
        [191, [0, 0]],
      ]),
    ),
    layer(
      "Glare on the first view",
      [
        group(
          path(
            [
              [262, 128],
              [318, 113],
              [291, 183],
              [238, 196],
            ],
            true,
          ),
          fill(mint, 79),
        ),
        group(
          path(
            [
              [276, 127],
              [300, 120],
              [277, 183],
              [253, 190],
            ],
            true,
          ),
          fill(mint, 84),
        ),
      ],
      scalar([
        [12, 0],
        [28, 100],
        [141, 100],
        [164, 0],
      ]),
    ),
    layer(
      "Unreadable rating plate seen at an angle",
      [
        group(
          path([
            [243, 150],
            [313, 131],
          ]),
          path([
            [245, 160],
            [311, 142],
          ]),
          path([
            [247, 172],
            [300, 157],
          ]),
          path([
            [249, 182],
            [319, 163],
          ]),
          stroke(dim, 1.4),
        ),
        group(
          path(
            [
              [230, 145],
              [326, 119],
              [333, 172],
              [237, 198],
            ],
            true,
          ),
          stroke(mint, 1.6),
          fill(steel),
        ),
      ],
      scalar([
        [0, 100],
        [141, 100],
        [164, 0],
      ]),
    ),
    layer(
      "Review marker",
      [
        group(
          path([
            [407, 147],
            [407, 160],
          ]),
          dot(407, 167, 3),
          stroke(amber, 1.8),
        ),
        group(
          path(
            [
              [407, 137],
              [429, 175],
              [385, 175],
            ],
            true,
          ),
          stroke(amber, 1.9),
          fill(ink),
        ),
      ],
      scalar([
        [86, 0],
        [105, 100],
        [142, 100],
        [168, 0],
      ]),
    ),
    layer(
      "Camera viewfinder",
      [
        group(dot(180, 140, 7), dot(180, 163, 7), stroke(dim, 1.4)),
        group(rect(190, 91, 185, 142, 8), stroke(dim, 1.4)),
        group(rect(163, 77, 233, 170, 16), stroke(mint, 1.6), fill(ink)),
      ],
      emerge(0, 12),
    ),
    stage(),
  ]);
}
