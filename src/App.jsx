import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import hero from "./assets/chef.png";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useWalletClient } from "wagmi";

function App() {
  const [count, setCount] = useState(0);
  const [energy, setEnergy] = useState(250);
  const [Reg, setReg] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const { data: walletClient } = useWalletClient();

  useEffect(() => {
    
    if (walletClient) {
      const walletAddress = localStorage.getItem("walletAddress");
    
      if (
        walletAddress?.toLowerCase() !==
        walletClient.account.address.toLowerCase()
      ) {
        setReg(true);
      }
    }
  }, [walletClient]);

  const handleTapImage = () => {
    if (energy > 0) {
      setCount(count + 1);
      setEnergy(energy - 1);
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 300);
    }
  };

  return (
    <div className="container">
      <div className="child">
        <div className="connect_child">
          {Reg ? (
            <div className="tapCont">
              <div className="no_cont">
                <img src={hero} alt="Hero" /> <span>{count}</span>
              </div>
              <h4>Master tapper</h4>
              <img
                src={hero}
                alt="Hero"
                className={`tapImg ${isAnimating ? "tap-animate" : ""}`}
                onClick={handleTapImage}
              />
              <h3>
                <span>{energy}</span>/<span>250</span>
              </h3>
            <ConnectButton />
            </div>
          ) : (
            <ConnectButton />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
