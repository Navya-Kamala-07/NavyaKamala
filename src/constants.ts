import { PlantInfo } from "./types";

export const SAMPLE_PLANTS: PlantInfo[] = [
  {
    id: "1",
    name: "Money Plant (మనీ ప్లాంట్)",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=400",
    water: "వారానికి ఒకసారి",
    sunlight: "పాక్షిక నీడ",
    soil: "బాగా డ్రైనేజీ ఉన్న మట్టి",
    careTips: ["ఆకులను తడి గుడ్డతో తుడవండి", "ఎక్కువ నీరు పోయకండి"]
  },
  {
    id: "2",
    name: "Aloe Vera (అలోవెరా)",
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=400",
    water: "రెండు వారాలకు ఒకసారి",
    sunlight: "ప్రత్యక్ష సూర్యరశ్మి",
    soil: "ఇసుక మిశ్రమ మట్టి",
    careTips: ["వేసవిలో కొంచెం నీడలో ఉంచండి", "మట్టి పూర్తిగా ఎండిన తర్వాతే నీరు పోయాలి"]
  },
  {
    id: "3",
    name: "Snake Plant (స్నేక్ ప్లాంట్)",
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae1cdc?auto=format&fit=crop&q=80&w=400",
    water: "నెలకు రెండుసార్లు",
    sunlight: "ఏ వెలుతురులోనైనా పెరుగుతుంది",
    soil: "సాధారణ తోట మట్టి",
    careTips: ["నైట్ రూమ్ లో ఉంచితే గాలి శుభ్రపడుతుంది", "తక్కువ సంరక్షణ సరిపోతుంది"]
  },
  {
    id: "4",
    name: "Tulsi (తులసి)",
    image: "https://images.unsplash.com/photo-1615144244229-84742e434850?auto=format&fit=crop&q=80&w=400",
    water: "రోజూ కొద్దిగా",
    sunlight: "పూర్తి సూర్యరశ్మి",
    soil: "సారవంతమైన గడ్డి నేల",
    careTips: ["చుట్టూ ఉన్న కలుపును తీసివేయండి", "మట్టి తేమగా ఉండేలా చూసుకోండి"]
  },
  {
    id: "5",
    name: "Rose (గులాబీ)",
    image: "https://images.unsplash.com/photo-1496062031456-07b8f162a322?auto=format&fit=crop&q=80&w=400",
    water: "ప్రత్యామ్నాయ రోజుల్లో",
    sunlight: "6-8 గంటల సూర్యరశ్మి",
    soil: "సేంద్రీయ ఎరువులు కలిపిన మట్టి",
    careTips: ["ఎండిన కొమ్మలను కత్తిరించండి", "మొక్క అడుగు భాగంలో నీరు పోయండి"]
  },
  {
    id: "6",
    name: "Hibiscus (మందార)",
    image: "https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?auto=format&fit=crop&q=80&w=400",
    water: "రోజూ ఒకసారి",
    sunlight: "ప్రకాశవంతమైన సూర్యరశ్మి",
    soil: "తేమను నిలిపివుంచే మట్టి",
    careTips: ["ఎరువులను క్రమం తప్పకుండా వాడండి", "పురుగుల నుండి రక్షించండి"]
  },
  {
    id: "7",
    name: "Neem (వేప)",
    image: "https://images.unsplash.com/photo-1621274403997-37aae1831894?auto=format&fit=crop&q=80&w=400",
    water: "వారానికి రెండుసార్లు",
    sunlight: "పూర్తి సూర్యరశ్మి",
    soil: "అన్ని రకాల నేలలు",
    careTips: ["చాలా తక్కువ మెయింటెనెన్స్ అవసరం", "ఔషధ గుణాలు పుష్కలంగా ఉంటాయి"]
  },
  {
    id: "8",
    name: "Jasmine (మల్లె)",
    image: "https://images.unsplash.com/photo-1556634241-d5f0bc27a140?auto=format&fit=crop&q=80&w=400",
    water: "రోజూ కొద్దిగా",
    sunlight: "పాక్షిక లేదా పూర్తి ఎండ",
    soil: "సారవంతమైన మట్టి",
    careTips: ["పూలు పూసిన తర్వాత కొమ్మలను కత్తిరించండి", "మంచి సువాసన కోసం తగినంత ఎండ కావాలి"]
  },
  {
    id: "9",
    name: "Curry Leaves (కరివేపాకు)",
    image: "https://images.unsplash.com/photo-1632742111531-bc6e6f6630f9?auto=format&fit=crop&q=80&w=400",
    water: "వారానికి మూడుసార్లు",
    sunlight: "ప్రకాశవంతమైన సూర్యరశ్మి",
    soil: "బాగా డ్రైనేజీ ఉన్న మట్టి",
    careTips: ["పుల్లటి మజ్జిగను అప్పుడప్పుడు పోయండి", "ఎరువుగా పేడ వాడండి"]
  },
  {
    id: "10",
    name: "Marigold (బంతిపూలు)",
    image: "https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?auto=format&fit=crop&q=80&w=400",
    water: "ప్రత్యామ్నాయ రోజుల్లో",
    sunlight: "పూర్తి సూర్యరశ్మి",
    soil: "సాధారణ పూల మట్టి",
    careTips: ["ఎండిన పూలను తీసివేయండి", "చీడపీడల నుండి కాపాడుతుంది"]
  },
  {
    id: "11",
    name: "Peace Lily (పీస్ లిల్లీ)",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?auto=format&fit=crop&q=80&w=400",
    water: "వారానికి ఒకసారి",
    sunlight: "తక్కువ వెలుతురు / నీడ",
    soil: "తేమగా ఉండే మట్టి",
    careTips: ["గాలిని శుద్ధి చేస్తుంది", "డైరెక్ట్ ఎండ తగలకుండా చూడండి"]
  },
  {
    id: "12",
    name: "Mint (పుదీనా)",
    image: "https://images.unsplash.com/photo-1603400521630-9f2de124b33b?auto=format&fit=crop&q=80&w=400",
    water: "రోజూ కొద్దిగా",
    sunlight: "పాక్షిక నీడ",
    soil: "తేమతో కూడిన సారవంతమైన మట్టి",
    careTips: ["చిగుళ్లను తుంచుతూ ఉండండి", "కుండీలలో వేగంగా పెరుగుతుంది"]
  }
];
