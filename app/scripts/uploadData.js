const admin = require("firebase-admin");
const serviceAccount = require("../../serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const routine = {
  monday: {
    morning: [
      "Neutrogena Hydro Boost (wash face)",
      "Clindamycin 1% (only on pimples if present)",
      "ISDIN Fusion Water SPF 50",
      "Biogel Shampoo"
    ],
    night: [
      "Neutrogena Hydro Boost",
      "Epiduo / Adapalene Duo (thin layer, full face)",
      "Clindamycin 1% (only on pimples if present)"
    ]
  },
  tuesday: {
    morning: [
      "Neutrogena Hydro Boost",
      "Clindamycin 1% (if pimples are present)",
      "ISDIN Fusion Water SPF 50"
    ],
    night: [
      "Neutrogena Hydro Boost",
      "Clindamycin 1% (if pimples are present)"
    ]
  },
  wednesday: {
    morning: [
      "Neutrogena Hydro Boost (wash face)",
      "Clindamycin 1% (only on pimples if present)",
      "ISDIN Fusion Water SPF 50",
      "Biogel Shampoo"
    ],
    night: [
      "Neutrogena Hydro Boost",
      "Epiduo / Adapalene Duo (thin layer, full face)",
      "Clindamycin 1% (only on pimples if present)"
    ]
  },
  thursday: {
    morning: [
      "Neutrogena Hydro Boost",
      "Clindamycin 1% (if pimples are present)",
      "ISDIN Fusion Water SPF 50"
    ],
    night: [
      "Neutrogena Hydro Boost",
      "Clindamycin 1% (only on pimples if present)"
    ]
  },
  friday: {
    morning: [
      "Neutrogena Hydro Boost (wash face)",
      "Clindamycin 1% (only on pimples if present)",
      "ISDIN Fusion Water SPF 50",
      "Biogel Shampoo"
    ],
    night: [
      "Neutrogena Hydro Boost",
      "Epiduo / Adapalene Duo (thin layer, full face)",
      "Clindamycin 1% (only on pimples if present)"
    ]
  },
  saturday: {
    morning: [
      "Neutrogena Hydro Boost (wash face)",
      "Clindamycin 1% (only on pimples if present)",
      "ISDIN Fusion Water SPF 50"
    ],
    night: [
      "Neutrogena Hydro Boost",
      "Clindamycin 1% (only on pimples if present)"
    ]
  },
  sunday: {
    morning: [
      "Neutrogena Hydro Boost (wash face)",
      "Clindamycin 1% (only on pimples if present)",
      "ISDIN Fusion Water SPF 50"
    ],
    night: [
      "Neutrogena Hydro Boost",
      "Epiduo / Adapalene Duo (thin layer, full face)",
      "Clindamycin 1% (only on pimples if present)"
    ]
  }
};

async function uploadRoutine() {
  for (const day of Object.keys(routine)) {
    await db.collection(day).doc("routine").set(routine[day]);
    console.log(`✔ ${day} uploaded`);
  }
  process.exit();
}

uploadRoutine();
