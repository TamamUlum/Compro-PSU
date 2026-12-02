import parameterTesterImage from "../assets/kalibrasi/parameter-tester.webp";
import gasFlowAnalyzerImage from "../assets/kalibrasi/gas-flow-analyzer.webp";
import incubatorAnalyzerImage from "../assets/kalibrasi/incubator-analyzer.webp";
import electricalSafetyImage from "../assets/kalibrasi/electrical-safety.webp";
import patientSimulatorImage from "../assets/kalibrasi/patient-simulator.webp";
import defibrillatorImage from "../assets/kalibrasi/defibrillator.webp";
import anakTimbangF1Image from "../assets/kalibrasi/anak-timbang-f1.webp";
import anakTimbangM2TwentyImage from "../assets/kalibrasi/anak-timbang-m2-20-kg.jpg";
import anakTimbangM2TenImage from "../assets/kalibrasi/anak-timbang-m2-10-kg.jpg";
import anakTimbangM2TwoImage from "../assets/kalibrasi/anak-timbang-m2-2-kg.jpg";

export const CALIBRATION_PRODUCTS = [
  { name: "Parameter Tester", image: parameterTesterImage },
  { name: "Gas Flow Analyzer", image: gasFlowAnalyzerImage },
  { name: "Incubator Analyzer", image: incubatorAnalyzerImage },
  { name: "Electrical Safety", image: electricalSafetyImage },
  { name: "Patient Simulator", image: patientSimulatorImage },
  { name: "Defibrillator", image: defibrillatorImage },
  { name: "Anak Timbang F1", image: anakTimbangF1Image },
  { name: "Anak Timbang M2 (20 Kg)", image: anakTimbangM2TwentyImage },
  { name: "Anak Timbang M2 (10 Kg)", image: anakTimbangM2TenImage },
  { name: "Anak Timbang M2 (2 Kg)", image: anakTimbangM2TwoImage },
];

export const MEDICAL_CALIBRATION_SERVICES = [
  ["Peralatan pernapasan", "Ventilator ICU"],
  ["Peralatan pernapasan", "Ventilator transport"],
  ["Peralatan pernapasan", "Ventilator neonatal"],
  ["Peralatan pernapasan", "CPAP"],
  ["Peralatan pernapasan", "BiPAP"],
  ["Peralatan pernapasan", "Flowmeter oksigen medis"],
  ["Peralatan pernapasan", "Oxygen blender (parameter aliran)"],
  ["Peralatan neonatal", "Baby incubator"],
  ["Peralatan neonatal", "Transport incubator"],
  ["Peralatan diagnostik", "Electrocardiograph (ECG/EKG)"],
  ["Peralatan monitoring", "ECG monitor"],
  ["Peralatan monitoring", "Patient monitor"],
  ["Peralatan monitoring", "Bedside monitor"],
  ["Peralatan tekanan darah", "Tensimeter digital"],
  ["Peralatan tekanan darah", "Tensimeter aneroid"],
  ["Peralatan tekanan darah", "NIBP monitor"],
  ["Peralatan kegawatdaruratan", "Defibrillator manual"],
  ["Peralatan kegawatdaruratan", "Automated External Defibrillator (AED)"],
  ["Peralatan penimbangan", "Timbangan badan digital"],
  ["Peralatan penimbangan", "Timbangan badan mekanik"],
  ["Peralatan penimbangan", "Timbangan bayi"],
  ["Peralatan penimbangan", "Timbangan kursi roda"],
];
