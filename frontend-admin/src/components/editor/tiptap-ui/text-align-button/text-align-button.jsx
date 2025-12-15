"use client";
import * as React from "react"
import { NodeSelection } from "prosemirror-state"

// --- Hooks ---
import { useTiptapEditor } from "@/hooks/use-tiptap-editor"

// --- Icons ---
import { AlignCenterIcon } from "@/components/editor/tiptap-icons/align-center-icon"
import { AlignJustifyIcon } from "@/components/editor/tiptap-icons/align-justify-icon"
import { AlignLeftIcon } from "@/components/editor/tiptap-icons/align-left-icon"
import { AlignRightIcon } from "@/components/editor/tiptap-icons/align-right-icon"

import { Button } from "@/components/editor/tiptap-ui-primitive/button"

export const textAlignIcons = {
  left: AlignLeftIcon,
  center: AlignCenterIcon,
  right: AlignRightIcon,
  justify: AlignJustifyIcon,
}

export const textAlignShortcutKeys = {
  left: "Ctrl-Shift-l",
  center: "Ctrl-Shift-e",
  right: "Ctrl-Shift-r",
  justify: "Ctrl-Shift-j",
}

export const textAlignLabels = {
  left: "왼쪽 정렬",
  center: "가운데 정렬",
  right: "오른쪽 정렬",
  justify: "양쪽 정렬",
}

export function hasSetTextAlign(commands) {
  return "setTextAlign" in commands
}

export function checkTextAlignExtension(editor) {
  if (!editor) return false

  const hasExtension = editor.extensionManager.extensions.some((extension) => extension.name === "textAlign")

  if (!hasExtension) {
    console.warn("TextAlign extension is not available. " +
      "Make sure it is included in your editor configuration.")
  }

  return hasExtension
}

export function canSetTextAlign(editor, align, alignAvailable) {
  if (!editor || !alignAvailable) return false

  const { state } = editor
  const { selection } = state

  // 이미지(NodeSelection)인 경우에는 TextAlign 대신 커스텀 이미지 정렬을 사용할 것이므로
  // 버튼을 활성화 상태로 두기 위해 true를 반환
  if (selection instanceof NodeSelection && selection.node?.type?.name === "image") {
    return true
  }

  try {
    return editor.can().setTextAlign(align);
  } catch {
    return false
  }
}

export function isTextAlignActive(editor, align) {
  if (!editor) return false
  return editor.isActive({ textAlign: align });
}

export function setTextAlign(editor, align) {
  if (!editor) return false

  const chain = editor.chain().focus()
  if (hasSetTextAlign(chain)) {
    return chain.setTextAlign(align).run();
  }
  return false
}

export function isTextAlignButtonDisabled(editor, alignAvailable, canAlign, userDisabled = false) {
  if (!editor || !alignAvailable) return true
  if (userDisabled) return true
  if (!canAlign) return true
  return false
}

export function shouldShowTextAlignButton(editor, canAlign, hideWhenUnavailable) {
  if (!editor?.isEditable) return false
  if (hideWhenUnavailable && !canAlign) return false
  return true
}

export function useTextAlign(
  editor,
  align,
  disabled = false,
  hideWhenUnavailable = false
) {
  const alignAvailable = React.useMemo(() => checkTextAlignExtension(editor), [editor])

  const canAlign = React.useMemo(
    () => canSetTextAlign(editor, align, alignAvailable),
    [editor, align, alignAvailable]
  )

  const isDisabled = isTextAlignButtonDisabled(editor, alignAvailable, canAlign, disabled)
  const isActive = isTextAlignActive(editor, align)

  const handleAlignment = React.useCallback(() => {
    if (!alignAvailable || !editor || isDisabled) return false
    return setTextAlign(editor, align);
  }, [alignAvailable, editor, isDisabled, align])

  const shouldShow = React.useMemo(
    () => shouldShowTextAlignButton(editor, canAlign, hideWhenUnavailable),
    [editor, canAlign, hideWhenUnavailable]
  )

  const Icon = textAlignIcons[align]
  const shortcutKey = textAlignShortcutKeys[align]
  const label = textAlignLabels[align]

  return {
    alignAvailable,
    canAlign,
    isDisabled,
    isActive,
    handleAlignment,
    shouldShow,
    Icon,
    shortcutKey,
    label,
  }
}

export const TextAlignButton = React.forwardRef((
  {
    editor: providedEditor,
    align,
    text,
    hideWhenUnavailable = false,
    className = "",
    disabled,
    onClick,
    children,
    ...buttonProps
  },
  ref
) => {
  const editor = useTiptapEditor(providedEditor)

  const {
    isDisabled,
    isActive,
    handleAlignment,
    shouldShow,
    Icon,
    shortcutKey,
    label,
  } = useTextAlign(editor, align, disabled, hideWhenUnavailable)

  const handleClick = React.useCallback((e) => {
    onClick?.(e)

    if (!e.defaultPrevented && !disabled) {
      const { state } = editor || {}
      const { selection, doc } = state || {}

      // 1) 이미지(NodeSelection)가 직접 선택된 경우: setImageAlign 사용
      if (selection instanceof NodeSelection && selection.node?.type?.name === "image") {
        editor
          .chain()
          .focus()
          .setImageAlign(align)
          .run()
        return
      }

      // 2) 커서가 이미지 바로 뒤의 문단 안에 있고, nodeBefore가 image인 경우
      const $from = selection?.$from
      const nodeBefore = $from?.nodeBefore

      if (nodeBefore && nodeBefore.type?.name === "image") {
        const imagePos = $from.pos - nodeBefore.nodeSize

        editor
          .chain()
          .focus()
          .command(({ tr }) => {
            tr.setNodeMarkup(imagePos, nodeBefore.type, {
              ...nodeBefore.attrs,
              dataAlign: align,
            })
            return true
          })
          .run()
        return
      }

      // 3) 커서 기준으로 문서 안에서 "가장 가까운 위쪽 이미지"를 찾아 정렬
      if (doc && selection) {
        const cursorPos = selection.from
        let targetImage = null

        doc.descendants((node, pos) => {
          if (node.type?.name === "image" && pos <= cursorPos) {
            targetImage = { node, pos }
          }
        })

        if (targetImage) {
          editor
            .chain()
            .focus()
            .command(({ tr }) => {
              tr.setNodeMarkup(targetImage.pos, targetImage.node.type, {
                ...targetImage.node.attrs,
                dataAlign: align,
              })
              return true
            })
            .run()
          return
        }
      }

      // 4) 그 외에는 기존 TextAlign 동작 (문단/제목 정렬)
      handleAlignment()
    }
  }, [onClick, disabled, handleAlignment, editor, align])

  if (!shouldShow || !editor || !editor.isEditable) {
    return null
  }

  return (
    <Button
      type="button"
      className={className.trim()}
      disabled={isDisabled}
      data-style="ghost"
      data-active-state={isActive ? "on" : "off"}
      data-disabled={isDisabled}
      role="button"
      tabIndex={-1}
      aria-label={label}
      aria-pressed={isActive}
      tooltip={label}
      shortcutKeys={shortcutKey}
      onClick={handleClick}
      {...buttonProps}
      ref={ref}>
      {children || (
        <>
          <Icon className="tiptap-button-icon" />
          {text && <span className="tiptap-button-text">{text}</span>}
        </>
      )}
    </Button>
  );
})

TextAlignButton.displayName = "TextAlignButton"

export default TextAlignButton
