const participants = [
  { name: "Luis", score: 87 },
  { name: "Ana", score: 95 },
  { name: "Marta", score: 72 },
  { name: "Pablo", score: 91 },
  { name: "Eva", score: 64 },
];

const sortedParticipants = [...participants].sort((first, second) => second.score - first.score);

const rankingLines = sortedParticipants.map(
  (participant, index) => `${index + 1}. ${participant.name} - ${participant.score} puntos`
);

const originalNames = participants.map((participant) => participant.name);

document.getElementById("rankingResult").textContent = rankingLines.join("\n");
document.getElementById("originalResult").textContent = originalNames.join(", ");
