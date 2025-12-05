import KanBanTask, { type KanBanItem } from "./KanBanTask";

interface Props {
  kanBanTasks: KanBanItem[];
  handlePrevStage: (curr: number, name: string) => void;
  handleNextStage: (curr: number, name: string) => void;
}

function KanBanBoard({ kanBanTasks, handleNextStage, handlePrevStage }: Props) {
  const stages = ["Backlog", "To-Do", "Ongoing", "Done"];

  const displayItemInStage = (stageIndex: number) => {
    const refined = kanBanTasks.filter((kanBan) => kanBan.stage === stageIndex);
    return refined.map((kan) => (
      <li key={kan.name}>
        {
          <KanBanTask
            handleNextStage={handleNextStage}
            handlePrevStage={handlePrevStage}
            kanBan={kan}
          />
        }
      </li>
    ));
  };
  return (
    <>
      {stages.map((stage, index) => {
        return (
          <div>
            <div>{stage}</div>
            <ul>{displayItemInStage(index)}</ul>
          </div>
        );
      })}
    </>
  );
}

export default KanBanBoard;
