import { VscDebugStart } from "react-icons/vsc";
import { Button } from "../../../shared/ui/base/button/Button";
import { IoExitOutline } from "react-icons/io5";
import {
  RuleButtonContainer,
  RuleHeader,
  RuleInnerContainer,
  RuleOuterContainer,
} from "../../../shared/ui/styles";

type NQueenRuleProps = {
  handleStartButton: () => void;
  handleBackButton: () => void;
};

export const QueenRule = ({
  handleStartButton,
  handleBackButton,
}: NQueenRuleProps) => {
  return (
    <div className={RuleOuterContainer}>
      <div className={RuleInnerContainer}>
        <h2 className={RuleHeader}>🎮 How to Play! 🎲</h2>
        <li>
          The game will give you a grid board with few or none region.
        </li>
        <li>
          You should place a queen in each region without making the queen attack each other.
        </li>
        <li>
          The Queen can attack in all directions: horizontally, vertically, and diagonally.
        </li>
        <li>Click one time to place a block in a grid.</li>
        <li>Click two time to place a Queen in a grid.</li>
        <li>Click three time to make a grid blank again.</li>
        <p className="mg-text-sm mg-text-gray-500">
          P.S. Got ideas to improve it or fun rule suggestions? or game ideas?
          Ping me at <code>dankoyuki398@gmail.com</code> 📩
        </p>
      </div>
      <div className={RuleButtonContainer}>
        <Button
          icon={<VscDebugStart />}
          label="Start"
          type="primary"
          onClick={handleStartButton}
        />
        <Button
          icon={<IoExitOutline />}
          label="Exit"
          type="secondary"
          onClick={handleBackButton}
        />
      </div>
    </div>
  );
};
