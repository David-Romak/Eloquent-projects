const roads = [
  "Alice's House-Bob's House",
  "Alice's House-Cabin",
  "Alice's House-Post Office",
  "Bob's House-Town Hall",
  "Daria's House-Ernie's House",
  "Daria's House-Town Hall",
  "Ernie's House-Grete's House",
  "Grete's House-Farm",
  "Grete's House-Shop",
  "Marketplace-Farm",
  "Marketplace-Post Office",
  "Marketplace-Shop",
  "Marketplace-Town Hall",
  "Shop-Town Hall",
];

// const roads = ["Alice's House-Post Office", "Marketplace-Post Office"]; //scenario i made up to show the problem
const roadGraph = Object.create(null); // {source :destinations[]}

for (road of roads) {
  const [source, destination] = road.split("-");
  if (!Object.hasOwn(roadGraph, source)) {
    roadGraph[source] = [];
  }
  roadGraph[source].push(destination);
  if (!Object.hasOwn(roadGraph, destination)) {
    roadGraph[destination] = [];
  }
  roadGraph[destination].push(source);
}

// robot movement
const undeliveredParcels = [
  { from: "Alice's House", to: "Marketplace" },
  { from: "Daria's House", to: "Shop" },
];

const locations = function () {
  const points = new Set();
  for (let road of roads) {
    const [source, destination] = road.split("-");
    points.add(source);
    points.add(destination);
  }
  return Array.from(points);
};

let robotLocation = locations()[0];
const parcelsAtHand = [];

function getParcelToTake(location) {
  return undeliveredParcels.find((p) => p.from === location);
}

function getParcelToDeliver(location) {
  return parcelsAtHand.find((p) => p.to === location);
}

function removeParcel(array, parcel) {
  const index = array.indexOf(parcel);
  if (index > -1) {
    array.splice(index, 1);
  }
}

let moves = 0;
const maxMoves = 100;

while (
  (undeliveredParcels.length !== 0 || parcelsAtHand.length !== 0) &&
  moves < maxMoves
) {
  console.log(`Robot at: ${robotLocation}`);

  const parcelToTake = getParcelToTake(robotLocation);
  const parcelToDeliver = getParcelToDeliver(robotLocation);

  if (parcelToDeliver) {
    console.log(`Delivering parcel to ${parcelToDeliver.to}`);
    removeParcel(parcelsAtHand, parcelToDeliver);
  }

  if (parcelToTake) {
    console.log(`Picking up parcel from ${parcelToTake.from}`);
    parcelsAtHand.push(parcelToTake);
    removeParcel(undeliveredParcels, parcelToTake);
  }

  const possibleMoves = roadGraph[robotLocation];
  robotLocation =
    possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
  moves++;
}

console.log(`Finished in ${moves} moves`);
