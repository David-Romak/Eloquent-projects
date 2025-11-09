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

const roadGraph = Object.create(null); // {source :destinations[]}

// console.log(roadGraph instanceof Object); // false

for (road of roads) {
  const [source, destination] = road.split("-");
  if (!Object.hasOwn(roadGraph, source)) {
    roadGraph[source] = [destination];
    roadGraph[destination] = [source];
  } else {
    roadGraph[source].push(destination);
  }
}

console.log(roadGraph);
