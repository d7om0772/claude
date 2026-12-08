// تسجيل التكوين: TechNews (1080×1920، 30fps). المدة من scene.duration (calculateMetadata).
// الافتراضي عينة القالب الحالي (studio/tech-news/sample.json)، والفيديو الحقيقي ينمرر بـ --props=props/<ID>.json (prepare.sh).
import React from "react";
import { CalculateMetadataFunction, Composition } from "remotion";
import sample from "../../tech-news/sample.json";
import { FPS, Props } from "./lib";
import { TechNews } from "./TechNews";

const calculateMetadata: CalculateMetadataFunction<Props> = ({ props }) => ({
  durationInFrames: Math.max(1, Math.round((props.scene.duration || 34) * FPS)),
});

export const RemotionRoot: React.FC = () => (
  <Composition
    id="TechNews"
    component={TechNews}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={Math.round(41.4 * FPS)}
    defaultProps={{ scene: sample as unknown as Props["scene"], audio: null } satisfies Props}
    calculateMetadata={calculateMetadata}
  />
);
