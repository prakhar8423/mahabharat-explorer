export const armies = {
  pandava: {
    name: "Pandava Forces",
    akshauhinis: 7,
    color: "var(--faction-pandava)",
    supremeCommander: "Dhrishtadyumna",
    charioteer: "Krishna (to Arjuna)",
    warriors: [
      { name: "Arjuna", note: "Peerless archer, wielder of Gandiva" },
      { name: "Bhima", note: "Mightiest mace-fighter on the field" },
      { name: "Yudhishthira", note: "The righteous king, slayer of Shalya" },
      { name: "Dhrishtadyumna", note: "Supreme commander, born to slay Drona" },
      { name: "Abhimanyu", note: "Arjuna's son, breaker of the Chakravyuha" },
      { name: "Ghatotkacha", note: "Bhima's rakshasa son, a host unto himself" },
      { name: "Shikhandi", note: "The instrument of Bhishma's fall" },
      { name: "Satyaki", note: "Yadava hero and devoted ally of Krishna" },
    ],
  },
  kaurava: {
    name: "Kaurava Forces",
    akshauhinis: 11,
    color: "var(--faction-kaurava)",
    supremeCommander: "Bhishma (then Drona, Karna, Shalya)",
    charioteer: "Shalya (to Karna)",
    warriors: [
      { name: "Bhishma", note: "The unconquerable grandsire, first commander" },
      { name: "Drona", note: "Master of arms, second commander" },
      { name: "Karna", note: "Surya's son, rival of Arjuna" },
      { name: "Duryodhana", note: "The Kaurava king, master of the mace" },
      { name: "Dushasana", note: "Duryodhana's brother who shamed Draupadi" },
      { name: "Ashwatthama", note: "Drona's son, blessed with near-immortality" },
      { name: "Kripacharya", note: "Eternal warrior and royal teacher" },
      { name: "Shalya", note: "King of Madra, fourth and final commander" },
    ],
  },
};

export const warSummary = {
  duration: "18 days",
  totalAkshauhinis: 18,
  outcome:
    "The Pandavas won the war of Kurukshetra, but at a devastating cost. Nearly every great warrior fell, the Kaurava line was annihilated, and Yudhishthira ascended a throne haunted by grief. The victory marked the end of an age.",
};

export const warDays = [
  { day: 1, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Bhishma", keyEvent: "Battle is joined; Bhishma's onslaught gives the Kauravas the early advantage. Uttara and Sweta of Virata's house fall." },
  { day: 2, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Bhishma", keyEvent: "The Pandavas regroup; Arjuna and Bhishma duel, and Drona is checked by Dhrishtadyumna." },
  { day: 3, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Bhishma", keyEvent: "Bhima routs the Kaurava ranks; an enraged Krishna nearly takes up arms before Arjuna restrains him." },
  { day: 4, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Bhishma", keyEvent: "Bhima wreaks havoc, slaying many of Duryodhana's brothers; Ghatotkacha enters the fray." },
  { day: 5, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Bhishma", keyEvent: "Heavy fighting continues; Satyaki and Bhima press the Kauravas as losses mount on both sides." },
  { day: 6, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Bhishma", keyEvent: "Drona's formations are broken by Dhrishtadyumna; Bhima penetrates deep into enemy lines." },
  { day: 7, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Bhishma", keyEvent: "Fierce duels rage across the field as both armies test new battle arrays." },
  { day: 8, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Bhishma", keyEvent: "Bhima slays more of Dhritarashtra's sons; Iravan, Arjuna's son, falls in battle." },
  { day: 9, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Bhishma", keyEvent: "Bhishma fights with terrible power, forcing Krishna to lift his chariot wheel in fury." },
  { day: 10, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Bhishma", keyEvent: "Arjuna, shielded by Shikhandi, fells Bhishma, who lies on a bed of arrows. The first commander falls." },
  { day: 11, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Drona", keyEvent: "Drona takes command and vows to capture Yudhishthira, but is repeatedly thwarted." },
  { day: 12, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Drona", keyEvent: "Bhagadatta and his war-elephant Supratika are slain by Arjuna after a fierce assault." },
  { day: 13, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Drona", keyEvent: "Abhimanyu breaks into the Chakravyuha and is surrounded and killed by many warriors at once." },
  { day: 14, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Drona", keyEvent: "Arjuna fulfils his vow, slaying Jayadratha by sunset; the battle rages on into the night." },
  { day: 15, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Drona", keyEvent: "Deceived into believing his son dead, Drona lays down his arms and is beheaded by Dhrishtadyumna." },
  { day: 16, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Karna", keyEvent: "Karna assumes command; Bhima slays Dushasana and drinks his blood, fulfilling his oath." },
  { day: 17, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Karna", keyEvent: "Karna and Arjuna meet in their decisive duel; Karna's chariot wheel sinks and Arjuna slays him." },
  { day: 18, pandavaCommander: "Dhrishtadyumna", kauravaCommander: "Shalya", keyEvent: "Yudhishthira kills Shalya; the army collapses, and Bhima breaks Duryodhana's thighs to end the war." },
];
