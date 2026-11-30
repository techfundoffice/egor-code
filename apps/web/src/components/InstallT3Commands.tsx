import { cn } from "~/lib/utils";

import { CommandBlock } from "./CommandBlock";

/**
 * Setup step for another computer. This fork is built from source. The upstream
 * t3.codes installers are not offered here.
 */
export function InstallT3Commands({
  command,
  className,
}: {
  readonly command: string;
  readonly className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <p className="text-xs text-muted-foreground">
        Build this fork from source, then run the command below. Do not use the t3.codes
        installers. They install the upstream project.
      </p>
      <CommandBlock command={command} />
    </div>
  );
}
