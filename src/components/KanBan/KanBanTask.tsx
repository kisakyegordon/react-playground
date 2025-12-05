import React from "react";

export interface KanBanItem {
  name: string;
  stage: number;
}

interface Props {
  kanBan: KanBanItem;
  handlePrevStage: (curr: number, name: string) => void;
  handleNextStage: (curr: number, name: string) => void;
}

function KanBanTask({ kanBan, handleNextStage, handlePrevStage }: Props) {
  const { name, stage } = kanBan;
  return (
    <>
      <div style={{}}>
        <button onClick={() => handlePrevStage(stage, name)}>back</button>
        <span>{name}</span>
        <button onClick={() => handleNextStage(stage, name)}>next</button>
      </div>
    </>
  );
}

export default KanBanTask;
