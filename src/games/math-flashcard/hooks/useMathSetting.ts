// hooks/useMathSetting.ts
import { useEffect, useState } from "react";
import { MathGameSettings } from "../utils/MFSettings";
import { GameOperationMode } from "../utils/GanerateQuestion";
import { settingResolver } from "../utils/settingsResolver";

export function useMathSetting(gameSettings: MathGameSettings) {
  const [timePerLevel, setTimePerLevel] = useState<number>(0);
  const [elementPerLevel, setElementPerLevel] = useState<number>(0);
  const [delayPerElement, setDelayPerElement] = useState<number>(0);
  const [levelOperation, setLevelOperation] =
    useState<GameOperationMode>("addAndSub");
  const [basicLim, setBasicLim] = useState<number>(0);
  const [mulLim, setMulLim] = useState<number>(0);
  const [divLim, setDivLim] = useState<number>(0);

  useEffect(() => {
    const {
      time,
      element,
      delay,
      ops,
      addAndSubLimit,
      multipicationLimit,
      divisionLimit,
    } = settingResolver(gameSettings);

    setTimePerLevel(time);
    setElementPerLevel(element);
    setDelayPerElement(delay);
    setLevelOperation(ops as GameOperationMode);
    setBasicLim(addAndSubLimit);
    setDivLim(divisionLimit);
    setMulLim(multipicationLimit);
  }, [gameSettings]);

  return {
    timePerLevel,
    elementPerLevel,
    delayPerElement,
    levelOperation,
    basicLim,
    mulLim,
    divLim,
  };
}
