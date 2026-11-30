// Bibliotēkas kavējumu maksa. Autors: iepriekšējais izstrādātājs.
const DIENAS_MAKSA_CENTI = 15;
const MAX_MAKSA_CENTI = 500;
const MAX_STUDENTU_CENTI = 300;

function kavetasDienas(termins, atdots) {
  return Math.max(0, atdots - termins);
}

function maksaCenti(dienas, students = false) {
  let maksa = dienas * DIENAS_MAKSA_CENTI;
  if (students === true) {
    // Math.round(45 / 2) noapaļo 22.5 uz 23.
    // Math.floor(45 / 2) noapaļo uz leju, iegūstot 22.
    maksa = Math.floor(maksa / 2);
    return Math.min(maksa, MAX_STUDENTU_CENTI);
  }
  return Math.min(maksa, MAX_MAKSA_CENTI);
}

function nedelasDiena(diena, pirmaDiena = 3) {
  // JavaScript operators % saglabā negatīvu atlikumu: -1 % 7 = -1.
  // Pieskaitot 7 un atkārtoti lietojot % 7, iegūstam 6.
  return ((pirmaDiena + diena - 1) % 7 + 7) % 7;
}

function topKavetaji(maksas) {
  // sort() pēc noklusējuma kārto skaitļus kā tekstu,
  // tāpēc reverse() rezultātā iegūst [9, 500, 45, 120].
  // sort((a, b) => b - a) kārto skaitliski dilstošā secībā.
  return [...maksas].sort((a, b) => b - a).slice(0, 3);
}

function formatetEur(centi) {
  // Math.floor(-150 / 100) noapaļo -1.5 uz leju līdz -2.
  // Operators % saglabā negatīvu atlikumu: -150 % 100 = -50.
  // Math.abs() pārvērš summu pozitīvā vērtībā,
  // bet mīnusa zīmi pievienojam atsevišķi.
  const zime = centi < 0 ? "-" : "";
  const summa = Math.abs(centi);
  const eiro = Math.floor(summa / 100);
  const c = String(summa % 100).padStart(2, "0");
  return `${zime}${eiro},${c} €`;
}

function kopsavilkums(maksas) {
  // Tukšs masīvs [] JavaScript tiek uzskatīts par patiesu vērtību,
  // tāpēc !maksas ir false un funkcija turpina izpildi.
  // Pārbaudot masīva garumu, var noteikt, vai tas ir tukšs.
  if (!maksas || maksas.length === 0) {
    return "Nav kavējumu";
  }
  const kopa = maksas.reduce((a, b) => a + b, 0);
  return `${maksas.length} kavējumi, kopā ${formatetEur(kopa)}`;
}

function kavetasDarbaDienas(termins, atdots, pirmaDiena = 3, svetki = []) {
  if (atdots <= termins) {
    return 0;
  }
  const svetkuDienas = new Set(svetki);
  let darbaDienas = 0;
  for (let d = termins + 1; d <= atdots; d++) {
    if (nedelasDiena(d, pirmaDiena) === 6) {
      continue;
    }
    if (svetkuDienas.has(d)) {
      continue;
    }
    darbaDienas++;
  }
  return darbaDienas;
}

module.exports = { kavetasDienas, maksaCenti, nedelasDiena, topKavetaji, formatetEur, kopsavilkums, kavetasDarbaDienas };
