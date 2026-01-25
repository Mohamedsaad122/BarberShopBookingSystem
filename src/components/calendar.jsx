import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";

// Simple Calendar component for beginners
function Calendar({ selected, onSelect, disabled, ...props }) {
  return (
    <div className="p-3">
      <DayPicker
        mode="single"
        selected={selected}
        onSelect={onSelect}
        disabled={disabled}
        showOutsideDays={true}
        className="p-0"
        classNames={{
          // Container styles
          months: "flex flex-col space-y-4 sm:space-x-4 sm:space-y-0",
          month: "space-y-4",

          // Header with month/year
          caption: "flex justify-center relative items-center",
          caption_label: "text-sm font-medium",

          // Navigation buttons
          nav: "space-x-1 flex items-center",
          nav_button: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
          nav_button_previous: "absolute left-1",
          nav_button_next: "absolute right-1",

          // Table layout
          table: "w-full border-collapse space-y-1",
          head_row: "flex",
          head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
          row: "flex w-full mt-2",
          cell: "text-center text-sm p-0 relative",

          // Day button styles
          day: "h-9 w-9 p-0 font-normal text-center rounded-md hover:text-white hover:bg-black hover:cursor-pointer",
          day_selected: "bg-[#D4AF37] text-black font-semibold hover:bg-[#D4AF37] hover:text-black hover:cursor-pointer",
          day_today: "bg-accent text-accent-foreground",
          day_outside: "text-muted-foreground opacity-50",
          day_disabled: "text-muted-foreground opacity-50 cursor-not-allowed",
          day_hidden: "invisible",
        }}
        components={{
          IconLeft: () => <ChevronLeft className="h-4 w-4" />,
          IconRight: () => <ChevronRight className="h-4 w-4" />,
        }}
        {...props}
      />
    </div>
  );
}

export { Calendar };
