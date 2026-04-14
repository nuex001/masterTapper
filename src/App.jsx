import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import hero from "./assets/chef.png";
function App() {
  const { address, isConnected, isConnecting, isReconnecting } = useAccount();
  const [count, setCount] = useState(0);
  const [energy, setEnergy] = useState(250);
  const [isAnimating, setIsAnimating] = useState(false);
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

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
          {isReconnecting ? (
            <div>Reconnecting...</div>
          ) : !isConnected ? (
            <div className="btns">
              {connectors.map((connector) => (
                <button
                  key={connector.uid}
                  onClick={() => connect({ connector })}
                  disabled={isConnecting}
                  className="btn"
                >
                  Connect {connector.name}
                </button>
              ))}
            </div>
          ) : (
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
