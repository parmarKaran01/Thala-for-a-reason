import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface DropdownProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  options: { label: string; value: string }[];
  onSelect?: (value: string) => void;
  placeholder?: string;
}

const Dropdown = React.forwardRef<HTMLButtonElement, DropdownProps>(
  ({ className, options, onSelect, placeholder = "Select option", ...props }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false)
    const [selected, setSelected] = React.useState<string | null>(null)
    const containerRef = React.useRef<HTMLDivElement>(null)

    const handleSelect = (value: string, label: string) => {
      setSelected(label)
      setIsOpen(false)
      if (onSelect) onSelect(value)
    }

    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setIsOpen(false)
        }
      }
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
      <div className="relative inline-block w-full" ref={containerRef}>
        <button
          type="button"
          ref={ref}
          className={cn(
            "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          onClick={() => setIsOpen(!isOpen)}
          {...props}
        >
          <span>{selected || placeholder}</span>
          <ChevronDown className={cn("h-4 w-4 opacity-50 transition-transform", isOpen && "rotate-180")} />
        </button>
        {isOpen && (
          <div className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-popover text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95">
            <div className="p-1">
              {options.map((option) => (
                <div
                  key={option.value}
                  className="relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 px-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                  onClick={() => handleSelect(option.value, option.label)}
                >
                  {option.label}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }
)
Dropdown.displayName = "Dropdown"

export { Dropdown }
