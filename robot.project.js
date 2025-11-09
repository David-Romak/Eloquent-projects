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

console.log(roadGraph);
