import { Button } from "@/shared/ui/button";
import type { ButtonProps } from "../types";

function ResetButton({ onReset }: ButtonProps) {
  return <Button onClick={onReset}>Clear All Filters</Button>;
}

export default ResetButton;
