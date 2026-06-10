const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all requests
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// API Endpoint returning character details
app.get('/api/characters', (req, res) => {
  const charactersData = {
    luffy: {
      tag: "Emperor of the Sea",
      title: "MONKEY D. LUFFY",
      desc: "The captain of the Straw Hat Pirates, user of the Hito Hito no Mi Model: Nika, carrying the legacy of Joyboy. A street-level threat turned global liberator with a bounty of 3,000,000,000 Berries."
    },
    zoro: {
      tag: "Pirate Hunter",
      title: "RORONOA ZORO",
      desc: "Master of the Three-Sword Style, wielder of the legendary blades Enma, Wado Ichimonji, and Sandai Kitetsu. A swordsman driven by a promise to become the strongest, radiating dark Conqueror's Haki and carrying a bounty of 1,111,000,000 Berries."
    },
    nami: {
      tag: "Cat Burglar",
      title: "NAMI",
      desc: "The brilliant navigator of the Straw Hat Pirates, possessing unmatched cartography skills and weather control with her Clima-Tact. Carrying a bounty of 366,000,000 Berries."
    },
    usopp: {
      tag: "God Usopp",
      title: "GOD USOPP",
      desc: "The sniper of the crew, a master of deception and slingshot weaponry, wielder of the Kuro Kabuto. The legendary 'Sogeking' with a bounty of 500,000,000 Berries."
    },
    sanji: {
      tag: "Black Leg",
      title: "VINSMOKE SANJI",
      desc: "The master cook of the Straw Hats, developer of the flame-clad Diable Jambe and Ifrit Jambe. A prince of the Germa Kingdom who fights using only his legs, carrying a bounty of 1,032,000,000 Berries."
    },
    chopper: {
      tag: "Cotton Candy Lover",
      title: "TONY TONY CHOPPER",
      desc: "The doctor of the crew, a blue-nosed reindeer who ate the Hito Hito no Mi. He manipulates his forms via Rumble Balls, including the massive Monster Point, and has a bounty of 1,000 Berries."
    },
    robin: {
      tag: "Devil Child",
      title: "NICO ROBIN",
      desc: "The archaeologist of the Straw Hat Pirates and sole survivor of Ohara. Wielder of the Hana Hana no Mi, capable of blooming limbs on any surface, carrying a bounty of 930,000,000 Berries."
    },
    franky: {
      tag: "Iron Man",
      title: "FRANKY",
      desc: "The shipwright of the crew, a cola-powered cyborg who built the Thousand Sunny. Wielder of devastating mechanical weapons and carrying a bounty of 394,000,000 Berries."
    },
    brook: {
      tag: "Soul King",
      title: "BROOK",
      desc: "The crew's musician and swordsman, a living skeleton who ate the Yomi Yomi no Mi. Wielder of the Soul Solid cane sword and ice-infused soul powers, carrying a bounty of 383,000,000 Berries."
    },
    jinbe: {
      tag: "First Son of the Sea",
      title: "JINBE",
      desc: "The helmsman of the Thousand Sunny, a master of Fish-Man Karate and former Warlord of the Sea. An honorable warrior representing the legacy of Fisher Tiger with a bounty of 1,100,000,000 Berries."
    },
    crew: {
      tag: "The Crew",
      title: "THE STRAW HAT ALLIANCE",
      desc: "Luffy, Zoro, Nami, Usopp, Sanji, Chopper, Robin, Franky, Brook, and Jinbe."
    }
  };

  res.json(charactersData);
});

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Fallback to serving index.html for any other route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`Luzo server is running on http://localhost:${PORT}`);
});
