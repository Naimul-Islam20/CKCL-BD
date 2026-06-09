/** Verified Unsplash URLs (all return 200) */

const u = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const HERO_IMAGES = [
  { src: u("1566073771259-6a8506099945", 1920), alt: "CKCL venue", label: "Club Grounds" },
  { src: u("1517248135467-4c7edcad34c4", 1920), alt: "Club lounge", label: "Lounge" },
  { src: u("1576013551627-0cc20b96c2a7", 1920), alt: "Play zone", label: "Play Zone" },
  { src: u("1631049307264-da0ec9d70304", 1920), alt: "Guest house", label: "Guest House" },
  { src: u("1497366216548-37526070297c", 1920), alt: "Convention hall", label: "Convention Hall" },
  { src: u("1414235077428-338989a2e8c0", 1920), alt: "Dining", label: "Dining" },
];

export const FACILITY_IMAGES = {
  guestHouse: u("1631049307264-da0ec9d70304"),
  bar: u("1514362545857-3bc16c4c7d1b"),
  salon: u("1590490360182-c33d57733427"),
  convention: u("1497366216548-37526070297c"),
  pool: u("1576013551627-0cc20b96c2a7"),
  cardRoom: u("1571896349842-33c89424de2d"),
};

export const GALLERY_STOCK = [
  u("1566073771259-6a8506099945"),
  u("1517248135467-4c7edcad34c4"),
  u("1571902943202-507ec2618e8f"),
  u("1582719478250-c89cae4dc85b"),
  u("1497366216548-37526070297c"),
  u("1414235077428-338989a2e8c0"),
  u("1576013551627-0cc20b96c2a7"),
  u("1555939594-58d7cb561ad1"),
  u("1529156069898-49953e39b3ac"),
  u("1555396273-367ea4eb4db5"),
  u("1511795409834-ef04bbd61622"),
  u("1600585154340-be6161a56a0c"),
];

export const PORTRAIT_IMAGES = [
  u("1560250097-0b93528c311a", 600),
  u("1573496359142-b8d87734a5a2", 600),
  u("1507003211169-0a1dd7228f2d", 600),
  u("1494790108377-be9c29b29330", 600),
  u("1500648767791-00dcc994a43e", 600),
  u("1438761681033-6461ffad8d80", 600),
  u("1534528741775-53994a69daeb", 600),
  u("1519345182560-3f2917c472ef", 600),
];

export const NEWS_IMAGES = [
  u("1497366216548-37526070297c"),
  u("1582719478250-c89cae4dc85b"),
  u("1571902943202-507ec2618e8f"),
  u("1517248135467-4c7edcad34c4"),
  u("1414235077428-338989a2e8c0"),
];
