import { team, firstName, lastName, addNum } from "./data.js";

import multiplyNum from "./data.js";
console.log(addNum(1, 2));
console.log(multiplyNum(2, 5));
console.log(addNum(10, 7));

function createTeamCard() {
  const teamContainerDiv = document.getElementById("team-container");
  if (team.length > 0) {
    for (let i = 0; i < team.length; i++) {
      const teamCard = document.createElement("div");
      teamCard.classList = "team-card";
      teamCard.innerHTML = `
        <img src = "${team[i].image}" alt = "${team[i].name}">
       <h3>${team[i].name}</h3>
          <h4>${team[i].role}</h4>
             <p>${team[i].description}</p>
        `;
      teamContainerDiv.appendChild(teamCard);
    }
  }
}

document.addEventListener("DOMContentLoaded", ()=> createTeamCard())