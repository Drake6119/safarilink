export const LANGS = ['en', 'sw', 'de', 'fr'];

export const STR = {
  en: {
    welcome: 'Welcome to SafariLink, your Mombasa visitor guide.',
    help: 'Ask about a place (e.g. "Fort Jesus opening hours") or type: attractions, restaurants, hotels, transport, emergency. Type LANG SW, DE or FR to change language.',
    hours: 'Hours', fees: 'Entry fee', directions: 'Getting there',
    unconfirmed: 'Not confirmed, please check on site',
    tbc: 'unconfirmed',
    verified: 'Verified', notVerified: 'Not yet verified',
    notFound: "Sorry, I don't have reliable info on that yet. Try: attractions, restaurants, hotels, transport, emergency.",
    langSet: 'Language set to English.',
    list: 'Options',
    emergency: 'Emergency numbers',
    noEmergency: 'Emergency numbers are not available yet.',
    resident: 'Residents', nonResident: 'Non-residents',
    adult: 'Adult', child: 'Child',
    guideFee: 'Guide fee', perNight: 'per night',
    phone: 'Customer care',
  },
  sw: {
    welcome: 'Karibu SafariLink, mwongozo wako wa Mombasa.',
    help: 'Uliza kuhusu mahali (mf. "Fort Jesus saa za kufungua") au andika: vivutio, mikahawa, hoteli, usafiri, dharura. Andika LANG EN, DE au FR kubadili lugha.',
    hours: 'Saa', fees: 'Ada ya kuingia', directions: 'Jinsi ya kufika',
    unconfirmed: 'Haijathibitishwa, tafadhali hakikisha ukifika',
    tbc: 'haijathibitishwa',
    verified: 'Imethibitishwa', notVerified: 'Bado haijathibitishwa',
    notFound: 'Samahani, sina taarifa za uhakika kuhusu hilo bado. Jaribu: vivutio, mikahawa, hoteli, usafiri, dharura.',
    langSet: 'Lugha imewekwa Kiswahili.',
    list: 'Chaguo',
    emergency: 'Nambari za dharura',
    noEmergency: 'Nambari za dharura hazijapatikana bado.',
    resident: 'Wakazi', nonResident: 'Wageni (si wakazi)',
    adult: 'Mtu mzima', child: 'Mtoto',
    guideFee: 'Ada ya mwongozo', perNight: 'kwa usiku',
    phone: 'Huduma kwa wateja',
  },
  de: {
    welcome: 'Willkommen bei SafariLink, Ihrem Mombasa-Reiseführer.',
    help: 'Fragen Sie nach einem Ort (z. B. "Fort Jesus Öffnungszeiten") oder tippen Sie: Sehenswürdigkeiten, Restaurants, Unterkünfte, Transport, Notfall. LANG EN, SW oder FR ändert die Sprache.',
    hours: 'Öffnungszeiten', fees: 'Eintritt', directions: 'Anfahrt',
    unconfirmed: 'Nicht bestätigt, bitte vor Ort prüfen',
    tbc: 'unbestätigt',
    verified: 'Geprüft', notVerified: 'Noch nicht geprüft',
    notFound: 'Dazu habe ich noch keine verlässlichen Infos. Versuchen Sie: Sehenswürdigkeiten, Restaurants, Unterkünfte, Transport, Notfall.',
    langSet: 'Sprache auf Deutsch eingestellt.',
    list: 'Optionen',
    emergency: 'Notrufnummern',
    noEmergency: 'Notrufnummern sind noch nicht verfügbar.',
    resident: 'Einheimische', nonResident: 'Ausländische Besucher',
    adult: 'Erwachsene', child: 'Kinder',
    guideFee: 'Gebühr Guide', perNight: 'pro Nacht',
    phone: 'Kundendienst',
  },
  fr: {
    welcome: 'Bienvenue sur SafariLink, votre guide de Mombasa.',
    help: 'Posez une question sur un lieu (ex. "Fort Jesus horaires") ou tapez : attractions, restaurants, hotels, transport, urgence. LANG EN, SW ou DE change la langue.',
    hours: 'Horaires', fees: "Tarif d'entrée", directions: 'Comment y aller',
    unconfirmed: 'Non confirmé, à vérifier sur place',
    tbc: 'non confirmé',
    verified: 'Vérifié', notVerified: 'Pas encore vérifié',
    notFound: "Désolé, je n'ai pas encore d'information fiable. Essayez : attractions, restaurants, hotels, transport, urgence.",
    langSet: 'Langue réglée sur le français.',
    list: 'Options',
    emergency: "Numéros d'urgence",
    noEmergency: "Les numéros d'urgence ne sont pas encore disponibles.",
    resident: 'Résidents', nonResident: 'Non-résidents',
    adult: 'Adulte', child: 'Enfant',
    guideFee: 'Frais de guide', perNight: 'par nuit',
    phone: 'Service client',
  },
};


// Category labels and list hints
export const CAT = {
  en: { attraction: 'Attractions', activity: 'Experiences', food: 'Restaurants', accommodation: 'Accommodation', beach: 'Beaches', transport: 'Transport' },
  sw: { attraction: 'Vivutio', activity: 'Shughuli', food: 'Mikahawa', accommodation: 'Malazi', beach: 'Fukwe', transport: 'Usafiri' },
  de: { attraction: 'Sehenswürdigkeiten', activity: 'Aktivitäten', food: 'Restaurants', accommodation: 'Unterkünfte', beach: 'Strände', transport: 'Transport' },
  fr: { attraction: 'Attractions', activity: 'Activités', food: 'Restaurants', accommodation: 'Hébergement', beach: 'Plages', transport: 'Transport' },
};

export const HINT = {
  en: { replyName: 'Reply with a name for details.', empty: 'No verified listings yet.' },
  sw: { replyName: 'Jibu kwa jina kupata maelezo.', empty: 'Bado hakuna orodha iliyothibitishwa.' },
  de: { replyName: 'Antworten Sie mit einem Namen für Details.', empty: 'Noch keine geprüften Einträge.' },
  fr: { replyName: 'Répondez avec un nom pour les détails.', empty: 'Pas encore de fiches vérifiées.' },
};

// USSD menu strings. Only characters in the standard GSM alphabet, so no c-cedilla in French.
export const U = {
  en: {
    main: ['Explore Mombasa', 'Find restaurants', 'Find accommodation', 'Emergency', 'Exit'],
    explore: ['Tourist attractions', 'Local experiences'],
    chooseLocation: 'Choose location',
    hoursLoc: 'Hours & location', fees: 'Entry fees', smsMe: 'SMS me details',
    smsSent: 'Details sent by SMS.', smsLimit: 'SMS limit reached. Try again later.',
    back: 'Back', invalid: 'Invalid choice.', none: 'No verified listings yet.',
    bye: 'Thank you for using SafariLink. Karibu tena!',
  },
  sw: {
    main: ['Gundua Mombasa', 'Tafuta mikahawa', 'Tafuta malazi', 'Dharura', 'Toka'],
    explore: ['Vivutio vya watalii', 'Uzoefu wa wenyeji'],
    chooseLocation: 'Chagua eneo',
    hoursLoc: 'Saa na mahali', fees: 'Ada za kuingia', smsMe: 'Nitumie SMS',
    smsSent: 'Maelezo yametumwa kwa SMS.', smsLimit: 'Kikomo cha SMS kimefika. Jaribu baadaye.',
    back: 'Rudi', invalid: 'Chaguo si sahihi.', none: 'Bado hakuna orodha iliyothibitishwa.',
    bye: 'Asante kwa kutumia SafariLink. Karibu tena!',
  },
  de: {
    main: ['Mombasa entdecken', 'Restaurants finden', 'Unterkunft finden', 'Notfall', 'Beenden'],
    explore: ['Sehenswürdigkeiten', 'Lokale Erlebnisse'],
    chooseLocation: 'Ort wählen',
    hoursLoc: 'Zeiten & Lage', fees: 'Eintrittspreise', smsMe: 'Details per SMS',
    smsSent: 'Details per SMS gesendet.', smsLimit: 'SMS-Limit erreicht. Später erneut versuchen.',
    back: 'Zurück', invalid: 'Ungültige Auswahl.', none: 'Noch keine geprüften Einträge.',
    bye: 'Danke für die Nutzung von SafariLink. Karibu tena!',
  },
  fr: {
    main: ['Explorer Mombasa', 'Trouver un restaurant', 'Trouver un hébergement', 'Urgences', 'Quitter'],
    explore: ['Sites touristiques', 'Expériences locales'],
    chooseLocation: 'Choisir le lieu',
    hoursLoc: 'Horaires & lieu', fees: "Tarifs d'entrée", smsMe: 'Recevoir par SMS',
    smsSent: 'Détails envoyés par SMS.', smsLimit: 'Limite SMS atteinte. Réessayez plus tard.',
    back: 'Retour', invalid: 'Choix invalide.', none: 'Pas encore de fiches vérifiées.',
    bye: "Merci d'utiliser SafariLink. Karibu tena!",
  },
};

STR.en.free = 'Free';
STR.sw.free = 'Bure';
STR.de.free = 'Kostenlos';
STR.fr.free = 'Gratuit';


// ---- Guides ----
Object.assign(STR.en, {
  guides: 'Tour guides', languages: 'Languages', dailyRate: 'Daily rate', guidePhone: 'Phone',
  noGuides: 'No verified guides listed yet.',
  noGuidesPlace: 'No verified guides listed for this site yet. Send GUIDES to see all.',
});
Object.assign(STR.sw, {
  guides: 'Waongozi wa watalii', languages: 'Lugha', dailyRate: 'Malipo kwa siku', guidePhone: 'Simu',
  noGuides: 'Bado hakuna waongozi waliothibitishwa.',
  noGuidesPlace: 'Bado hakuna waongozi waliothibitishwa kwa eneo hili. Tuma GUIDES kuona wote.',
});
Object.assign(STR.de, {
  guides: 'Reiseführer', languages: 'Sprachen', dailyRate: 'Tagespreis', guidePhone: 'Telefon',
  noGuides: 'Noch keine geprüften Guides.',
  noGuidesPlace: 'Noch keine geprüften Guides für diesen Ort. Senden Sie GUIDES für alle.',
});
Object.assign(STR.fr, {
  guides: 'Guides touristiques', languages: 'Langues', dailyRate: 'Tarif journalier', guidePhone: 'Téléphone',
  noGuides: 'Pas encore de guides vérifiés.',
  noGuidesPlace: 'Pas encore de guides pour ce site. Envoyez GUIDES pour voir tous.',
});

// Help texts now mention guides
STR.en.help = 'Ask about a place (e.g. "Fort Jesus opening hours") or type: attractions, restaurants, hotels, guides, transport, emergency. Type LANG SW, DE or FR to change language.';
STR.sw.help = 'Uliza kuhusu mahali (mf. "Fort Jesus saa za kufungua") au andika: vivutio, mikahawa, hoteli, waongozi, usafiri, dharura. Andika LANG EN, DE au FR kubadili lugha.';
STR.de.help = 'Fragen Sie nach einem Ort (z. B. "Fort Jesus Öffnungszeiten") oder tippen Sie: Sehenswürdigkeiten, Restaurants, Unterkünfte, Guides, Transport, Notfall. LANG EN, SW oder FR ändert die Sprache.';
STR.fr.help = 'Posez une question sur un lieu (ex. "Fort Jesus horaires") ou tapez : attractions, restaurants, hotels, guides, transport, urgence. LANG EN, SW ou DE change la langue.';

// USSD: main menu now has "Tour guides" (Emergency = 5, Exit = 6) and places get "Find a guide"
U.en.main = ['Explore Mombasa', 'Find restaurants', 'Find accommodation', 'Tour guides', 'Emergency', 'Exit'];
U.sw.main = ['Gundua Mombasa', 'Tafuta mikahawa', 'Tafuta malazi', 'Waongozi wa watalii', 'Dharura', 'Toka'];
U.de.main = ['Mombasa entdecken', 'Restaurants finden', 'Unterkunft finden', 'Reiseführer', 'Notfall', 'Beenden'];
U.fr.main = ['Explorer Mombasa', 'Trouver un restaurant', 'Trouver un hébergement', 'Guides touristiques', 'Urgences', 'Quitter'];
U.en.findGuide = 'Find a guide';
U.sw.findGuide = 'Tafuta mwongozo';
U.de.findGuide = 'Guide finden';
U.fr.findGuide = 'Trouver un guide';


// ---- Guide requests (USSD) ----
Object.assign(U.en, {
  requestGuide: 'Request this guide',
  consent: 'Your number will be shared with {name}.',
  confirmYes: 'Yes, send request',
  requestSent: 'Request sent. The guide will contact you. Details sent by SMS.',
  requestLimit: 'Request limit reached. Try again later.',
  requestFailed: 'Could not send the request. Try again later.',
});
Object.assign(U.sw, {
  requestGuide: 'Omba mwongozo huyu',
  consent: 'Nambari yako itashirikiwa na {name}.',
  confirmYes: 'Ndiyo, tuma ombi',
  requestSent: 'Ombi limetumwa. Mwongozo atawasiliana nawe. Maelezo yametumwa kwa SMS.',
  requestLimit: 'Kikomo cha maombi kimefika. Jaribu baadaye.',
  requestFailed: 'Imeshindikana kutuma ombi. Jaribu baadaye.',
});
Object.assign(U.de, {
  requestGuide: 'Diesen Guide anfragen',
  consent: 'Ihre Nummer wird mit {name} geteilt.',
  confirmYes: 'Ja, Anfrage senden',
  requestSent: 'Anfrage gesendet. Der Guide meldet sich. Details per SMS.',
  requestLimit: 'Anfragelimit erreicht. Später erneut versuchen.',
  requestFailed: 'Anfrage fehlgeschlagen. Später erneut versuchen.',
});
Object.assign(U.fr, {
  requestGuide: 'Demander ce guide',
  consent: 'Votre numéro sera partagé avec {name}.',
  confirmYes: 'Oui, envoyer',
  requestSent: 'Demande envoyée. Le guide vous contactera. Détails par SMS.',
  requestLimit: 'Limite atteinte. Réessayez plus tard.',
  requestFailed: "Échec de l'envoi. Réessayez plus tard.",
});


// ---- Transport drivers ----
Object.assign(STR.en, {
  drivers: 'Taxis & tuk-tuks', vehicleTaxi: 'Taxi', vehicleTuktuk: 'Tuk-tuk',
  plate: 'Plate', fare: 'Fare', fareDefault: 'agree before the ride',
  noDrivers: 'No verified drivers listed yet.',
  noDriversArea: 'No verified drivers for this area yet. Send TAXI to see all.',
});
Object.assign(STR.sw, {
  drivers: 'Teksi na tuk-tuk', vehicleTaxi: 'Teksi', vehicleTuktuk: 'Tuk-tuk',
  plate: 'Namba ya gari', fare: 'Nauli', fareDefault: 'kubaliana kabla ya safari',
  noDrivers: 'Bado hakuna madereva waliothibitishwa.',
  noDriversArea: 'Bado hakuna madereva waliothibitishwa kwa eneo hili. Tuma TAXI kuona wote.',
});
Object.assign(STR.de, {
  drivers: 'Taxis & Tuk-Tuks', vehicleTaxi: 'Taxi', vehicleTuktuk: 'Tuk-Tuk',
  plate: 'Kennzeichen', fare: 'Fahrpreis', fareDefault: 'vor der Fahrt vereinbaren',
  noDrivers: 'Noch keine geprüften Fahrer.',
  noDriversArea: 'Noch keine geprüften Fahrer für diesen Ort. Senden Sie TAXI für alle.',
});
Object.assign(STR.fr, {
  drivers: 'Taxis & tuk-tuks', vehicleTaxi: 'Taxi', vehicleTuktuk: 'Tuk-tuk',
  plate: 'Plaque', fare: 'Tarif', fareDefault: 'à convenir avant la course',
  noDrivers: 'Pas encore de chauffeurs vérifiés.',
  noDriversArea: 'Pas encore de chauffeurs pour ce lieu. Envoyez TAXI pour voir tous.',
});

// USSD: main menu is now 7 items (Transport = 5, Emergency = 6, Exit = 7)
U.en.main = ['Explore Mombasa', 'Find restaurants', 'Find accommodation', 'Tour guides', 'Transport', 'Emergency', 'Exit'];
U.sw.main = ['Gundua Mombasa', 'Tafuta mikahawa', 'Tafuta malazi', 'Waongozi wa watalii', 'Usafiri', 'Dharura', 'Toka'];
U.de.main = ['Mombasa entdecken', 'Restaurants finden', 'Unterkunft finden', 'Reiseführer', 'Transport', 'Notfall', 'Beenden'];
U.fr.main = ['Explorer Mombasa', 'Trouver un restaurant', 'Trouver un hébergement', 'Guides touristiques', 'Transport', 'Urgences', 'Quitter'];

Object.assign(U.en, { pickupArea: 'Pick-up area', requestRide: 'Request this driver',
  requestSentRide: 'Ride request sent. The driver will contact you. Details sent by SMS.' });
Object.assign(U.sw, { pickupArea: 'Eneo la kuchukuliwa', requestRide: 'Omba dereva huyu',
  requestSentRide: 'Ombi la usafiri limetumwa. Dereva atawasiliana nawe. Maelezo yametumwa kwa SMS.' });
Object.assign(U.de, { pickupArea: 'Abholort', requestRide: 'Diesen Fahrer anfragen',
  requestSentRide: 'Fahrtanfrage gesendet. Der Fahrer meldet sich. Details per SMS.' });
Object.assign(U.fr, { pickupArea: 'Lieu de prise en charge', requestRide: 'Demander ce chauffeur',
  requestSentRide: 'Demande envoyée. Le chauffeur vous contactera. Détails par SMS.' });

// Help texts now mention taxi
STR.en.help = 'Ask about a place (e.g. "Fort Jesus opening hours") or type: attractions, restaurants, hotels, guides, taxi, transport, emergency. Type LANG SW, DE or FR to change language.';
STR.sw.help = 'Uliza kuhusu mahali (mf. "Fort Jesus saa za kufungua") au andika: vivutio, mikahawa, hoteli, waongozi, teksi, usafiri, dharura. Andika LANG EN, DE au FR kubadili lugha.';
STR.de.help = 'Fragen Sie nach einem Ort (z. B. "Fort Jesus Öffnungszeiten") oder tippen Sie: Sehenswürdigkeiten, Restaurants, Unterkünfte, Guides, Taxi, Transport, Notfall. LANG EN, SW oder FR ändert die Sprache.';
STR.fr.help = 'Posez une question sur un lieu (ex. "Fort Jesus horaires") ou tapez : attractions, restaurants, hotels, guides, taxi, transport, urgence. LANG EN, SW ou DE change la langue.';