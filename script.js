let points = 0n;
let prestigeBoost = 1n;
let totalPoints = 0n;
let remainings = 0n;
let pointsPerSecond = 1n;
let upgrade1Cost = 5n;
let upgrade2Cost = 100n;
let prestigeUpgrade1Cost = 10n;
let prestigeUpgrade2Cost = 25n;
let upgrade1Effect = 1n;
let upgrade1Level = 0n;
let upgrade2Level = 0n;
let baseUp1 = 2n;
let PPOR = 0n;
let prestigePoints = 0n;
let prestigeUpgrade2Max = 0n;
let answer;
const number = document.getElementById("number");
const languageSelector = document.getElementById("languageSelector");
const PPS = document.getElementById("PPS");
const prestige = document.getElementById("prestige");
const dimensions = document.getElementById("dimensions");
const deletebutton = document.getElementById("deletebutton");
const prestigebutton = document.getElementById("prestigebutton");
const upgrade1 = document.getElementById("upgrade1");
const upgrade2 = document.getElementById("upgrade2");
const prestigeupgrade1 = document.getElementById("prestigeupgrade1");
const prestigeupgrade2 = document.getElementById("prestigeupgrade2");
const settingstxt = document.getElementById("settingstxt");
const prestigetxt = document.getElementById("prestigetxt");
const dimensionstxt = document.getElementById("dimensionstxt");
const conf = document.getElementById("conf");
const pres = document.getElementById("pres");
const ache = document.getElementById("ache");
const languageSave = "language"
const save = {
    saveGame() {
        const data = {
            points: points.toString(),
            upgrade1Cost: upgrade1Cost.toString(),
            upgrade2Cost: upgrade2Cost.toString(),
            upgrade1Level: upgrade1Level.toString(),
            upgrade2Level: upgrade2Level.toString(),
            prestigePoints: prestigePoints.toString(),
            totalPoints: totalPoints.toString(),
            prestigeUpgrade1Cost: prestigeUpgrade1Cost.toString(),
            prestigeUpgrade2Cost: prestigeUpgrade2Cost.toString(),
            prestigeUpgrade2Max: prestigeUpgrade2Max.toString(),
        }
        localStorage.setItem("gameSave", JSON.stringify(data));
    },
    loadSave() {
        const data = JSON.parse(localStorage.getItem("gameSave"));
        if (!data) return;
        points = BigInt(data.points);
        upgrade1Cost = BigInt(data.upgrade1Cost);
        upgrade2Cost = BigInt(data.upgrade2Cost);
        upgrade1Level = BigInt(data.upgrade1Level);
        upgrade2Level = BigInt(data.upgrade2Level);
        prestigePoints = BigInt(data.prestigePoints);
        totalPoints = BigInt(data.totalPoints);
        prestigeUpgrade1Cost = BigInt(data.prestigeUpgrade1Cost);
        prestigeUpgrade2Cost = BigInt(data.prestigeUpgrade2Cost);
        prestigeUpgrade2Max = BigInt(data.prestigeUpgrade2Max);
        updateUI();
    },
    deleteSave() {
        points = 0n;
        upgrade1Cost = 5n;
        upgrade2Cost = 100n;
        upgrade1Level = 0n;
        upgrade2Level = 0n;
        prestigePoints = 0n;
        totalPoints = 0n;
        prestigeUpgrade1Cost = 10n;
        prestigeUpgrade2Cost = 25n;
        prestigeUpgrade2Max = 0n;
        save.saveGame();
    }
}
const acheivements = {
    ach1: { // wow: get 1000 points in total
        state: "locked"
    },
    ach2: { // prestige: get 1e12 points in total
        state: "locked"
    },
    ach3: { // Antimatter Dimensions: buy the 2nd prestige upgrade
        state: "locked"
    },
}
const acheivementstxt = document.getElementById("acheivementstxt");
const prestigeboost = document.getElementById("prestigeboost");
const acheivementinfo = document.getElementById("acheivementinfo");
const acheivementElement = document.querySelectorAll(".acheivement");
acheivementElement.forEach(btn => {
    btn.addEventListener("click", () => {
        acheivementinfo.textContent = btn.getAttribute("data-req-" + language);
    });
});
let language = localStorage.getItem(languageSave) || "en";
if (languageSelector) {
  languageSelector.value = language;
  languageSelector.addEventListener("change", () => {
    language = languageSelector.value;
    localStorage.setItem(languageSave, language);
    updateUI();
  });
}
function updateUI() {
    if (number) {
        if (language === "en") {
            number.textContent = `you have ${formatBigInt(points)} point(s)`;
        } else {
            number.textContent = `você tem ${formatBigInt(points)} ponto(s)`;
        }
    }
    if (PPS) {
        if (language === "en") {
            PPS.textContent = `you are gaining ${formatBigInt(pointsPerSecond)} point(s) per second`;
        } else {
            PPS.textContent = `você está ganhando ${formatBigInt(pointsPerSecond)} ponto(s) por segundo`;
        }
    }
    if (upgrade1) {
        if (upgrade1Level >= 5n) {
            upgrade2.style.display = "block";
        } else {
            upgrade2.style.display = "none";
        }
        if (language === "en") {
            upgrade1.textContent = `${formatBigInt(baseUp1)}x point gain, cost: ${formatBigInt(upgrade1Cost)}`;
        } else {
            upgrade1.textContent = `${formatBigInt(baseUp1)}x o ganho de pontos, custo: ${formatBigInt(upgrade1Cost)}`;
        }
        if (points >= upgrade1Cost) {
            upgrade1.style.border = "10px solid rgb(0, 255, 0)";
        } else {
            upgrade1.style.border = "10px solid white";
        }
    }
    if (upgrade2) {
        if (language === "en") {
            upgrade2.textContent = `+1 to upgrade 1 base, cost: ${formatBigInt(upgrade2Cost)}`;
        } else {
            upgrade2.textContent = `+1 para a base do primeiro upgrade, custo: ${formatBigInt(upgrade2Cost)}`;
        }
        if (points >= upgrade2Cost) {
            upgrade2.style.border = "10px solid rgb(0, 255, 0)";
        } else {
            upgrade2.style.border = "10px solid white"
        }
    }
    if (totalPoints >= 10n ** 12n) {
        prestige.style.display = "block";
    }
    if (conf) {
        if (language === "en") {
             conf.textContent = "Settings";
        } else {
            conf.textContent = "Configurações";
        }
    }
    if (pres) {
        if (language === "en") {
            pres.textContent = `you have ${formatBigInt(prestigePoints)} prestige point(s)`;
        } else {
            pres.textContent = `você tem ${formatBigInt(prestigePoints)} ponto(s) de prestígio`;
        }
    }
    if (prestigetxt) {
        if (language === "en") {
            prestigetxt.textContent = "Prestige";
        } else {
            prestigetxt.textContent = "Prestígio";
        }
    }
    if (prestigebutton) {
        if (language === "en") {
            prestigebutton.textContent = `this will reset EVERYTHING before prestige, in exchange, you will gain ${formatBigInt(PPOR)} prestige points`;
        } else {
            prestigebutton.textContent = `isso irá resetar TUDO antes do prestígio, em troca, você irá ganhar ${formatBigInt(PPOR)} pontos de prestígio`;
        }
    }
    if (deletebutton) {
        if (language === "en") {
            deletebutton.textContent = "Delete save";
        } else {
            deletebutton.textContent = "Deletar save";
        }
    }
    if (prestigeboost) {
        if (language === "en") {
            prestigeboost.textContent = `your point gain is increased by ${formatBigInt(prestigeBoost)}x based on prestige points`;
        } else {
            prestigeboost.textContent = `o seu ganho de pontos é aumentado por ${formatBigInt(prestigeBoost)}x baseado nos seus pontos de prestígio`;
        }
    }
    if (prestigeupgrade1) {
        if (language === "en") {
            if (prestigeUpgrade1Cost > 0n) {
                prestigeupgrade1.textContent = "squares prestige multiplier, cost: 10";
            } else {
                prestigeupgrade1.textContent = "squares prestige multiplier, cost: BOUGHT";
            }
        } else {
            if (prestigeUpgrade1Cost > 0n) {
                prestigeupgrade1.textContent = "eleva o multiplicador de prestígio ao quadrado, custo: 10";
            } else {
                prestigeupgrade1.textContent = "eleva o multiplicador de prestígio ao quadrado, custo: COMPRADO";
            }
        }
    }
    if (prestigeupgrade2) {
        if (language === "en") {
            if (prestigeUpgrade2Cost > 0n) {
                prestigeupgrade2.textContent = "unlocks dimensions, cost: 25";
            } else {
                prestigeupgrade2.textContent = "unlocks dimensions, cost: BOUGHT";
            }
        } else {
            if (prestigeUpgrade2Cost > 0n) {
                prestigeupgrade2.textCoentent = "desbloqueia as dimensões, custo: 25";
            } else {
                prestigeupgrade2.textContent = "desbloqueia as dimensões, custo: COMPRADO";
            }
        }
    }
    if (ache) {
        if (language === "en") {
            ache.textContent = "Acheivements";
        } else {
            ache.textContent = "Conquistas";
        }
    }
    if (acheivements.ach3.state === "unlocked") {
        dimensions.style.display = "block";
    }
    if (dimensionstxt) {
        if (language === "en") {
            dimensionstxt.textContent = "Dimensions";
        } else {
            dimensionstxt.textContent = "Dimensões";
        }
    }
    if (language === "en") {
        settingstxt.textContent = "Misc.";
        acheivementstxt.textContent = "Acheivements"
    } else {
        settingstxt.textContent = "Conf.";
        acheivementstxt.textContent = "Conquistas"
    }
}
function formatBigInt(bigIntValue) {
  const str = bigIntValue.toString();
  if (str.length <= 5) {
    return str;
  }
  const firstDigit = str[0];
  const decimals = str.slice(1, 3);
  const exponent = str.length - 1;
  return `${firstDigit}.${decimals}e${exponent}`;
}
function Sqrt(value) {
  if (value < 0n) return 0n;
  if (value < 2n) return BigInt(value);
  let x0 = value / 2n;
  let x1 = (x0 + value / x0) / 2n;
  while (x1 < x0) {
    x0 = x1;
    x1 = (x0 + value / x0) / 2n;
  }
  return BigInt(x0);
}
function checkAch() {
    if (totalPoints >= 10n ** 3n) {
        if (acheivements.ach1.state !== "unlocked") {
            save.saveGame();
        }
        acheivements.ach1.state = "unlocked";
    }
    if (totalPoints >= 10n ** 12n) {
        if (acheivements.ach2.state !== "unlocked") {
            save.saveGame();
        }
        acheivements.ach2.state = "unlocked";
    }
    if (prestigeUpgrade2Max >= 1n) {
        if (acheivements.ach3.state !== "unlocked") {
            save.saveGame();
        }
        acheivements.ach3.state = "unlocked";
    }
}
function updateAchUI() {
    if (acheivementElement.length) {
        let indexAch = 0;
        for (let acheivement in acheivements) {
          if (acheivements[acheivement].state === "unlocked") {
            acheivementElement[indexAch].style.borderColor = "#48ff00";
          }
          indexAch++;
        }
    }
}
if (upgrade1) {  
    upgrade1.onclick = function () {
        if (points < upgrade1Cost) return;
        while (points >= upgrade1Cost) {
            points -= upgrade1Cost;
            if (upgrade1Level <= 5n) {
                upgrade1Cost = upgrade1Cost * Sqrt(Sqrt(upgrade1Cost)) * 30n / 19n;
            } else {
                upgrade1Cost = upgrade1Cost * Sqrt(Sqrt(upgrade1Cost));
            }
            upgrade1Level++;
        }
    }
}
if (upgrade2) {
    upgrade2.onclick = function () {
        if (points < upgrade2Cost) return;
        while (points >= upgrade2Cost) {
            points -= upgrade2Cost;
            if (upgrade2Level === 0n) {
                upgrade2Cost = upgrade2Cost * 5n;
            } else {
                upgrade2Cost = upgrade2Cost * Sqrt(upgrade2Cost);
            }
            upgrade2Level++;
        }
    }
}
if (deletebutton) {
    deletebutton.onclick = function () {
        if (language === "en") {
            answer = window.prompt("Are you sure? This will delete ALL of your progress!");
            if (answer === "yes") {
                save.deleteSave();
                updateUI();
            }
        } else {
            answer = window.prompt("Você tem certeza? Isso irá deletar TODO o seu progresso!")
            if (answer === "sim") {
                save.deleteSave();
                updateUI();
            }
        }
    }
}
if (prestigebutton) {
    prestigebutton.onclick = function () {
        if (PPOR >= 1n) {
            prestigePoints += PPOR;
            points = 0n;
            upgrade1Cost = 5n;
            upgrade2Cost = 100n;
            upgrade1Level = 0n;
            upgrade2Level = 0n;
        }
    }
}
if (prestigeupgrade1) {
    prestigeupgrade1.onclick = function () {
        if (prestigePoints < 10n || prestigeUpgrade1Cost < 0n) return;
        prestigePoints -= 10n;
        prestigeUpgrade1Cost = -1n;
    }
}
if (prestigeupgrade2) {
    prestigeupgrade2.onclick = function () {
        if (prestigePoints < 25n || prestigeUpgrade2Cost < 0n) return;
        prestigePoints -= 25n;
        prestigeUpgrade2Cost = -1n;
        prestigeUpgrade2Max++;
    }
}
setInterval(() => {
    if (prestigeUpgrade1Cost > 0) {
        prestigeBoost = prestigePoints + 1n;
    } else {
        prestigeBoost = (prestigePoints + 1n) ** 2n;
    }
    upgrade1Effect = baseUp1 ** upgrade1Level;
    pointsPerSecond = upgrade1Effect * prestigeBoost;
    points += pointsPerSecond / 50n;
    totalPoints += pointsPerSecond / 50n;
    remainings += (pointsPerSecond * 2n) % 100n;
    baseUp1 = 2n + upgrade2Level;
    PPOR = Sqrt(Sqrt(Sqrt(points / 10n ** 12n)));
    if (remainings >= 100n) {
        points++;
        totalPoints++;
        remainings -= 100n;
    }
    updateUI();
    checkAch();
    updateAchUI();
}, 20);
setInterval(() => {
    save.saveGame();
}, 5000);
window.addEventListener("beforeunload", save.saveGame);
window.addEventListener("load", save.loadSave);
window.addEventListener("load", save.saveGame);