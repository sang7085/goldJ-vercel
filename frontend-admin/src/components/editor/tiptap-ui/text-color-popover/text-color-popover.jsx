"use client";

import * as React from "react";

// --- Hooks ---
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";

// --- UI Primitives ---
import { Button } from "@/components/editor/tiptap-ui-primitive/button";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/editor/tiptap-ui-primitive/popover";
import { Separator } from "@/components/editor/tiptap-ui-primitive/separator";

// --- Styles ---
import "@/components/editor/tiptap-ui/text-color-popover/text-color-popover.scss";

const DEFAULT_TEXT_COLORS = [
  { label: "기본", value: "#333333" },
  { label: "회색", value: "#666666" },
  { label: "빨강", value: "#e03131" },
  { label: "주황", value: "#f08c00" },
  { label: "노랑", value: "#f59f00" },
  { label: "초록", value: "#2b8a3e" },
  { label: "파랑", value: "#1971c2" },
  { label: "보라", value: "#7048e8" },
];

// PopoverTrigger asChild를 쓰기 위해 forwardRef 로 감싸야 클릭/포커스 이벤트가 정상 동작함
export const TextColorPopoverButton = React.forwardRef(
  ({ activeColor, isActive, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        type="button"
        data-style="ghost"
        data-active-state={isActive ? "on" : "off"}
        data-appearance="default"
        role="button"
        tabIndex={-1}
        aria-label="텍스트 색상"
        tooltip="Text color"
        {...props}
      >
        <span className="tiptap-text-color-button">
          <span className="tiptap-text-color-button-letter">A</span>
          <span
            className="tiptap-text-color-button-underline"
            style={{ backgroundColor: activeColor || "#333333" }}
          />
        </span>
      </Button>
    );
  }
);

TextColorPopoverButton.displayName = "TextColorPopoverButton";

export function TextColorPopover({
  editor: providedEditor,
  colors = DEFAULT_TEXT_COLORS,
}) {
  const editor = useTiptapEditor(providedEditor);
  const [isOpen, setIsOpen] = React.useState(false);

  if (!editor || !editor.isEditable) {
    return null;
  }

  const currentColor =
    editor.getAttributes("textStyle")?.color || null;

  const handleSetColor = (color) => {
    editor.chain().focus().setColor(color).run();
    setIsOpen(false);
  };

  const handleUnsetColor = () => {
    editor.chain().focus().unsetColor().run();
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <TextColorPopoverButton
          activeColor={currentColor || colors[0]?.value || "#333333"}
          isActive={!!currentColor}
        />
      </PopoverTrigger>
      <PopoverContent aria-label="Text colors">
        <div className="tiptap-text-color-content">
          <div className="tiptap-button-group" data-orientation="horizontal">
            {colors.map((color) => (
              <Button
                key={color.value}
                type="button"
                data-style="ghost"
                aria-label={color.label}
                onClick={() => handleSetColor(color.value)}
              >
                <span
                  className="tiptap-text-color-swatch"
                  style={{ backgroundColor: color.value }}
                />
              </Button>
            ))}
          </div>
          <Separator />
          <div className="tiptap-button-group">
            <Button
              type="button"
              data-style="ghost"
              onClick={handleUnsetColor}
            >
              기본 색상으로
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default TextColorPopover;


