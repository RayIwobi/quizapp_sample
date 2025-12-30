import React, { useEffect, useState } from "react";
import { getShortDeviceId } from "../utils/deviceId";
import { verifyCode } from "../utils/Licenseutils";
import { Preferences } from "@capacitor/preferences";
import "./activate.css"
import {useNavigate} from 'react-router-dom'

export default function ActivationScreen() {
  const [deviceId, setDeviceId] = useState("");
  const [code, setCode] = useState("");

  const navigate = useNavigate()

  useEffect(() => {
    (async () => {
      const d = await getShortDeviceId();
      setDeviceId(d);
    })();
  }, []);

  async function handleActivate() {
    const ok = await verifyCode(deviceId, code);

    if (ok) {
      await Preferences.set({ key: "app_activated", value: "true" });
      alert("Activation successful!");
      navigate(-1)
    } else {
      alert("Invalid activation code.");
    }
  }

  return (
    <div className="activationContainer">
    <div>
      <h2>Activation Required</h2>

      <div className="idgenerate">
      <p><strong>Your Device ID:</strong></p>&nbsp;
      <p>{deviceId}</p>
      </div>
      <h3>(Copy and send your device id to the person you bought this app from or call 07060758339)</h3>

      <label>Enter Activation Code</label><br/>
      <input
        type="text"
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())} 
        placeholder="ACT-XXXXX"
        className="activationcodebar"
      /><br/>

      <button
        className="activatebutton"
        onClick={handleActivate}
      >
        Activate
      </button>

      <h4 className='note'>After activation click on menu to select subject</h4>
    </div>
    </div>
  );
}
