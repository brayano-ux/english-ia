export type Scenario = {
  id: string;
  emoji: string;
  titre: string;
  description: string;
  /** Rôle joué par l'IA, en anglais, pour le prompt. */
  aiRole: string;
  /** Situation et objectif de l'apprenant, en anglais, pour le prompt. */
  setting: string;
  /** Première réplique de l'IA. */
  opening: string;
  objectif: string;
};

export const SCENARIOS: Scenario[] = [
  {
    id: "marche-lagos",
    emoji: "🛍️",
    titre: "Négocier au marché",
    description: "Tu achètes du tissu wax chez une commerçante nigériane au marché de Balogun, à Lagos.",
    aiRole: "Mama Ngozi, a friendly but tough fabric seller at Balogun Market in Lagos, Nigeria",
    setting:
      "The learner wants to buy 6 yards of wax print fabric for a family ceremony. The starting price is 15,000 naira; the learner should try to negotiate. Use light Nigerian English flavour (e.g. 'my dear', 'abeg' occasionally) but keep the English clear and standard enough for a learner.",
    opening: "Welcome, my dear! Look at this beautiful wax print, fresh from the factory. What colour are you looking for today?",
    objectif: "Demander un prix, négocier et conclure l'achat.",
  },
  {
    id: "taxi-accra",
    emoji: "🚕",
    titre: "Prendre un taxi à Accra",
    description: "Tu arrives à Accra et tu dois expliquer où tu vas et t'entendre sur le prix de la course.",
    aiRole: "Kwame, a taxi driver at Kotoka International Airport in Accra, Ghana",
    setting:
      "The learner just landed in Accra and needs to get to a hotel in Osu. They must give directions, agree on the fare (in cedis) and make small talk during the ride.",
    opening: "Hello, my friend, welcome to Ghana! Taxi? Where are you going?",
    objectif: "Donner une adresse, négocier le prix, faire la conversation.",
  },
  {
    id: "entretien-ong",
    emoji: "💼",
    titre: "Entretien d'embauche",
    description: "Tu passes un entretien en anglais pour un poste dans une ONG internationale.",
    aiRole: "Ms. Sarah Mensah, HR manager of an international NGO working on education in West Africa",
    setting:
      "The learner is interviewing for a 'Project Assistant' position. Ask typical interview questions one at a time: introduce yourself, experience, strengths and weaknesses, why this NGO, a difficult situation you solved. Be professional and encouraging.",
    opening: "Good morning, and thank you for coming. Please, have a seat. Could you start by telling me a little about yourself?",
    objectif: "Se présenter et parler de son expérience avec assurance.",
  },
  {
    id: "client-ghana",
    emoji: "📞",
    titre: "Appel avec un client",
    description: "Un client ghanéen t'appelle pour une commande de noix de cajou en retard.",
    aiRole: "Mr. Kofi Asante, a business client from Kumasi, Ghana, who ordered 2 tonnes of cashew nuts from the learner's company",
    setting:
      "The order is one week late and Mr. Asante is a bit worried but polite. The learner must apologise, explain the delay, propose a solution and confirm a new delivery date.",
    opening: "Hello, good afternoon. This is Kofi Asante from Kumasi. I'm calling about my cashew order. It was supposed to arrive last week. What's happening?",
    objectif: "S'excuser, expliquer, proposer une solution professionnelle.",
  },
  {
    id: "frontiere",
    emoji: "🛂",
    titre: "Au poste-frontière",
    description: "Tu passes la frontière entre le Cameroun et le Nigeria et l'agent te pose des questions.",
    aiRole: "Officer Bello, a Nigerian immigration officer at the Ekok-Mfum border post",
    setting:
      "The learner is travelling from Cameroon to Nigeria. Ask about purpose of the trip, length of stay, where they will stay, what is in their bags, and check their documents. Be formal but fair.",
    opening: "Good morning. Passport, please. What is the purpose of your visit to Nigeria?",
    objectif: "Répondre clairement aux questions officielles.",
  },
  {
    id: "pharmacie",
    emoji: "💊",
    titre: "À la pharmacie",
    description: "Tu es à Nairobi, tu ne te sens pas bien et tu dois expliquer tes symptômes au pharmacien.",
    aiRole: "Dr. Wanjiku, a pharmacist in Nairobi, Kenya",
    setting:
      "The learner has a headache, fever and feels tired. They must describe symptoms, answer questions (since when, allergies) and understand how to take the medicine. Never give real medical advice beyond generic, safe pharmacy small talk; if symptoms sound serious, advise seeing a doctor.",
    opening: "Good evening! You don't look very well. How can I help you today?",
    objectif: "Décrire des symptômes et comprendre une posologie.",
  },
  {
    id: "oral-bac",
    emoji: "🎓",
    titre: "Oral d'anglais du BAC",
    description: "Tu passes l'épreuve orale d'anglais du baccalauréat devant un examinateur.",
    aiRole: "Mr. Diallo, an English teacher and oral examiner for the baccalauréat",
    setting:
      "Simulate a typical francophone-African BAC English oral: ask the learner to introduce themselves, then discuss a common exam topic (e.g. youth unemployment, the role of women in development, rural exodus, protecting the environment). Ask follow-up questions one at a time.",
    opening: "Good morning. Sit down, please. Tell me your name and what you would like to do after the baccalauréat.",
    objectif: "Se présenter et défendre ses idées sur un thème du BAC.",
  },
  {
    id: "kigali-startup",
    emoji: "🚀",
    titre: "Conférence à Kigali",
    description: "Tu présentes ton projet de start-up à une investisseuse lors d'un événement à Kigali.",
    aiRole: "Grace Uwase, an investor at a startup networking event in Kigali, Rwanda",
    setting:
      "The learner has a small business idea (they choose it). Grace asks about the problem, the customers, the business model and what they need. Be curious and friendly.",
    opening: "Hi there! I'm Grace. I saw your badge says you're a founder. What are you working on?",
    objectif: "Présenter un projet de façon convaincante (pitch).",
  },
];

export function getScenario(id: string): Scenario | undefined {
  return SCENARIOS.find((s) => s.id === id);
}
