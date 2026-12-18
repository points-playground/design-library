"use client"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@ui-sdk/react/command"
import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog"
import { Search } from "lucide-react"
import { useState, type ReactElement } from "react"
import { cx } from "../../lib/cx"

export interface PaletteCommand {
  value: string
  label: string
  group?: string
  keywords?: string[]
  shortcut?: string
  onSelect?: () => void
}

export interface CommandPaletteProps {
  commands: readonly PaletteCommand[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onAction?: (value: string) => void
  trigger?: ReactElement
  triggerLabel?: string
  title?: string
  placeholder?: string
  emptyText?: string
  className?: string
}

function groupsOf(commands: readonly PaletteCommand[]) {
  const groups = new Map<string, PaletteCommand[]>()
  for (const command of commands) {
    const name = command.group ?? "Commands"
    groups.set(name, [...(groups.get(name) ?? []), command])
  }
  return [...groups.entries()]
}

export function CommandPalette({
  commands,
  open,
  defaultOpen = false,
  onOpenChange,
  onAction,
  trigger,
  triggerLabel = "Search components",
  title = "Search components",
  placeholder = "Search by name, category or product",
  emptyText = "Nothing matches that search.",
  className,
}: CommandPaletteProps) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen)
  const isOpen = open ?? ownOpen
  const setOpen = (next: boolean) => {
    if (open === undefined) setOwnOpen(next)
    onOpenChange?.(next)
  }
  return (
    <Dialog open={isOpen} onOpenChange={(next) => setOpen(next)}>
      {trigger ? (
        <DialogTrigger shortcut="mod+k" render={trigger} />
      ) : (
        <DialogTrigger shortcut="mod+k" className={cx("pp-command-trigger", className)}>
          <Search aria-hidden="true" strokeWidth={1.75} />
          <span className="pp-command-trigger-label">{triggerLabel}</span>
          <DialogShortcut className="pp-command-trigger-keys" />
        </DialogTrigger>
      )}
      <DialogBackdrop className="pp-command-backdrop" />
      <DialogContent className="pp-command-dialog">
        <DialogTitle className="pp-visually-hidden">{title}</DialogTitle>
        <Command
          className="pp-command"
          onAction={(value) => {
            commands.find((command) => command.value === value)?.onSelect?.()
            onAction?.(value)
            setOpen(false)
          }}
        >
          <div className="pp-command-search">
            <Search aria-hidden="true" strokeWidth={1.75} />
            <CommandInput className="pp-command-input" aria-label={title} placeholder={placeholder} />
          </div>
          <CommandEmpty className="pp-command-empty">{emptyText}</CommandEmpty>
          <CommandList className="pp-command-list">
            {groupsOf(commands).map(([group, items]) => (
              <CommandGroup key={group} className="pp-command-group">
                <CommandGroupLabel className="pp-command-group-label">{group}</CommandGroupLabel>
                {items.map((command) => (
                  <CommandItem
                    key={command.value}
                    value={command.value}
                    keywords={command.keywords}
                    shortcut={command.shortcut}
                    className="pp-command-item"
                  >
                    <span className="pp-command-item-label">{command.label}</span>
                    {command.shortcut && <CommandShortcut className="pp-command-item-keys" />}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
