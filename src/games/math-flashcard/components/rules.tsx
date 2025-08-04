import { Button } from "../../../shared/ui/base/button/Button";
import { VscDebugStart } from "react-icons/vsc";
import { IoExitOutline } from "react-icons/io5";
import { RuleButtonContainer, RuleHeader, RuleInnerContainer, RuleOuterContainer } from "../../../shared/ui/styles";

type MathRuleProps = {
  handleStartButton: () => void;
  handleBackButton: () => void;
};

export const MathRule = ({ handleStartButton, handleBackButton }: MathRuleProps) => {
  return (
    <div className={RuleOuterContainer}>
      <div className={RuleInnerContainer}>
        <h2 className={RuleHeader}>🎮 How to Play! 🎲</h2>
        <ul className="mg-list-disc mg-ml-6 mg-space-y-2">
          <li>The game shows math operations like <code>+1</code>, <code>*3</code>, <code>/5</code>, etc.</li>
          <li>You always start from <strong>0</strong>.</li>
          <li>If it says <code>+1</code>, you add 1 to the total.</li>
          <li>If it says <code>*3</code>, you multiply your current total by 3.</li>
          <li>
            Operators:
            <ul className="mg-list-disc mg-ml-6">
              <li><code>+</code> means addition</li>
              <li><code>-</code> means subtraction</li>
              <li><code>*</code> means multiplication</li>
              <li><code>/</code> means division</li>
            </ul>
          </li>
        </ul>
        <p className="mg-text-sm mg-text-gray-500">
          P.S. Got ideas to improve it or fun rule suggestions? or game ideas? Ping me at <code>dankoyuki398@gmail.com</code> 📩
        </p>
      </div>

      <div className={RuleButtonContainer}>
        <Button icon={<VscDebugStart />} label="Start" type="primary" onClick={handleStartButton} />
        <Button icon={<IoExitOutline />} label="Exit" type="secondary" onClick={handleBackButton} />
      </div>
    </div>
  );
};
