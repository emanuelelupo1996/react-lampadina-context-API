import { useState } from "react";
import LampadinaContext from "./contexts/LampadinaContext";
import Lampadina from "./components/Lampadina";

function App() {
  // 1. Crei uno stato reattivo invece di un oggetto fisso
  const [isAccesa, setIsAccesa] = useState(true);

  const datiDaCondividere = {
    isAccesa,
    setIsAccesa, // 2. Passi anche la funzione per modificare lo stato
    lang: "it"
  };

  return (
    <LampadinaContext.Provider value={datiDaCondividere}>
      <Lampadina />
    </LampadinaContext.Provider>
  );
}

export default App;