// components/common/SkeletonBox.jsx
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export function SkeletonBox({ height = 300, width = "100%", borderRadius = 8 }) {
  return <Skeleton height={height} width={width} borderRadius={borderRadius} />;
}
